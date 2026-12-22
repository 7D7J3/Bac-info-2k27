/**
 * ai-index.gs — Le prof IA lit les PDF de la plateforme + la transcription de la vidéo en cours.
 * 3ème fichier du projet Apps Script (à côté de drive-pdfs.gs et ai-proxy.gs).
 *
 * 1) Une seule fois : exécute la fonction  startIndexing  (autorise l'accès Drive si demandé).
 *    Elle lit chaque PDF avec Gemini et garde une fiche texte dans un fichier privé de ton Drive
 *    ("bac-ai-index.json"). Elle se relance toute seule toutes les 10 min jusqu'à "Terminé".
 * 2) Quand tu ajoutes de nouveaux PDF : ré-exécute startIndexing (seuls les nouveaux sont traités).
 */
const INDEX_NAME = 'bac-ai-index.json';
const SUBJ_KEYS = {
  "Algo & Programmation": ["algo", "prog", "info"],
  "Mathématiques": ["math"],
  "Physique & Chimie": ["phys", "chimie"],
  "STI (Mme Salma)": ["salma"],
  "STI (Mr Omar)": ["omar"]
};
const STOP = ['dans', 'pour', 'avec', 'comment', 'quelle', 'quel', 'quels', 'cette', 'mais', 'plus', 'faire', 'est-ce', 'chnowa', 'chnoua', 'kifech', 'exercice', 'cours', 'donne', 'explique', 'explication'];

function norm_(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

function indexFile_() {
  const root = DriveApp.getRootFolder();           // fichier PRIVÉ (pas dans le dossier partagé)
  const it = root.getFilesByName(INDEX_NAME);
  return it.hasNext() ? it.next() : root.createFile(INDEX_NAME, '{"docs":[],"fails":{}}', MimeType.PLAIN_TEXT);
}
function readIndex_() {
  let idx = {};
  try { idx = JSON.parse(indexFile_().getBlob().getDataAsString() || '{}'); } catch (e) {}
  idx.docs = idx.docs || []; idx.fails = idx.fails || {};
  return idx;
}

function subjectOf_(folderName) {
  const n = norm_(folderName);
  for (const s in SUBJ_KEYS) if (SUBJ_KEYS[s].some(k => n.indexOf(k) !== -1)) return s;
  return null;
}
function collect_(node, subject, path, out) {
  node.files.forEach(f => out.push({ id: f.id, name: f.name, subject: subject, path: path }));
  node.folders.forEach(sub => collect_(sub, subject, path ? path + ' > ' + sub.name : sub.name, out));
}
function listPdfs_() {
  const root = tree_(DriveApp.getFolderById(ROOT_ID));
  const out = [];
  root.folders.forEach(top => { const s = subjectOf_(top.name); if (s) collect_(top, s, top.name, out); });
  return out;
}

function geminiText_(parts, maxTokens, model) {
  const props = PropertiesService.getScriptProperties();
  const res = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'x-goog-api-key': props.getProperty('GEMINI_KEY') },
    payload: JSON.stringify({ contents: [{ role: 'user', parts: parts }], generationConfig: { maxOutputTokens: maxTokens, temperature: 0.2 } })
  });
  const code = res.getResponseCode();
  if (code === 429) throw new Error('RATE');
  if (code >= 500) throw new Error('BUSY');          // 500/502/503/504 : surcharge temporaire de Google, pas la faute du PDF
  const data = JSON.parse(res.getContentText());
  if (code !== 200) throw new Error('HTTP ' + code + ' ' + (data.error && data.error.message || ''));
  const ps = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
  return ps.map(p => p.text || '').join('\n').trim();
}

function buildIndex() {
  const start = Date.now();
  const f = indexFile_();
  const idx = readIndex_();
  const props = PropertiesService.getScriptProperties();
  const models = [props.getProperty('GEMINI_MODEL') || AI_MODEL, 'gemini-flash-lite-latest'];
  const done = {}; idx.docs.forEach(d => done[d.id] = 1);
  const todo = listPdfs_().filter(p => !done[p.id] && (idx.fails[p.id] || 0) < 3);
  Logger.log('Déjà indexés : ' + idx.docs.length + ' | restants : ' + todo.length);
  let busyInARow = 0;

  for (const p of todo) {
    if (Date.now() - start > 4.5 * 60 * 1000) { Logger.log('Pause (temps), la suite au prochain passage.'); return; }
    try {
      const blob = DriveApp.getFileById(p.id).getBlob();
      const bytes = blob.getBytes();
      if (bytes.length > 15 * 1024 * 1024) { idx.fails[p.id] = 3; Logger.log('Trop gros, ignoré : ' + p.name); f.setContent(JSON.stringify(idx)); continue; }
      const parts = [
        { text: "Voici un document de la plateforme de révision du Bac tunisien (matière : " + p.subject + ", dossier : " + p.path + "). " +
                "Écris en français une fiche texte fidèle : 1) type de document (cours, série, correction) et chapitre ; 2) notions, définitions, formules et méthodes clés ; " +
                "3) pour chaque exercice : énoncé résumé et, si une correction est présente, la méthode et le résultat. N'invente rien. Maximum 900 mots." },
        { inlineData: { mimeType: 'application/pdf', data: Utilities.base64Encode(bytes) } }
      ];
      let text = null, busy = false;
      for (const m of models) {                       // essaie le modèle principal, puis le modèle "lite"
        try { text = geminiText_(parts, 2000, m); busy = false; break; }
        catch (e) { if (String(e).indexOf('BUSY') !== -1) { busy = true; continue; } throw e; }
      }
      if (busy) {                                      // Google est surchargé : on NE compte PAS d'échec
        busyInARow++;
        Logger.log('Google surchargé (503), on réessaie : ' + p.name);
        if (busyInARow >= 3) { Logger.log('Toujours surchargé, on réessaiera au prochain passage.'); return; }
        Utilities.sleep(20000);
        continue;
      }
      busyInARow = 0;
      if (text) idx.docs.push({ id: p.id, name: p.name, path: p.path, subject: p.subject, text: text });
      else idx.fails[p.id] = (idx.fails[p.id] || 0) + 1;
      f.setContent(JSON.stringify(idx));
      Logger.log('OK : ' + p.name);
      Utilities.sleep(7000);   // limite gratuite : ~10 requêtes / minute
    } catch (e) {
      if (String(e).indexOf('RATE') !== -1) { Logger.log('Limite Gemini atteinte, on réessaiera au prochain passage.'); return; }
      idx.fails[p.id] = (idx.fails[p.id] || 0) + 1;
      f.setContent(JSON.stringify(idx));
      Logger.log('Échec (' + idx.fails[p.id] + '/3) : ' + p.name + ' — ' + String(e).slice(0, 120));
    }
  }
  Logger.log('Terminé ✅ (' + idx.docs.length + ' documents indexés)');
  stopIndexing();
}

function startIndexing() {
  stopIndexing();
  ScriptApp.newTrigger('buildIndex').timeBased().everyMinutes(10).create();
  buildIndex();
}
function stopIndexing() {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'buildIndex') ScriptApp.deleteTrigger(t); });
}

// ---------- contexte ajouté au prompt à chaque question ----------
function context_(subject, question, video, videoId, t) {
  let out = '';
  try {
    const idx = readIndex_();
    const words = norm_(question + ' ' + video).split(/[^a-z0-9]+/).filter(w => w.length > 3 && STOP.indexOf(w) === -1);
    const scored = idx.docs.filter(d => d.subject === subject).map(d => {
      const hay = norm_(d.name + ' ' + d.path + ' ' + d.text);
      let s = 0; words.forEach(w => { if (hay.indexOf(w) !== -1) s++; });
      return { d: d, s: s };
    }).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 3);
    if (scored.length) {
      out += '\n\nDOCUMENTS DU COURS sur la plateforme (extraits). Base-toi dessus quand c\'est pertinent et cite le nom du document :\n' +
        scored.map(x => '--- ' + x.d.path + ' / ' + x.d.name + ' ---\n' + x.d.text.slice(0, 2500)).join('\n');
    }
  } catch (e) {}
  try {
    const tr = transcript_(videoId, t);
    if (tr) out += '\n\nTRANSCRIPTION AUTOMATIQUE de la vidéo en cours autour de la minute où est l\'élève (peut contenir des erreurs, surtout en derja) :\n' + tr;
  } catch (e) {}
  return out;
}

function transcript_(id, t) {
  if (!/^[\w-]{11}$/.test(id || '')) return '';
  const cache = CacheService.getScriptCache();
  let lines = cache.get('tr2_' + id);
  if (lines === null) {
    lines = '';
    try {
      const html = UrlFetchApp.fetch('https://www.youtube.com/watch?v=' + id + '&hl=fr', {
        muteHttpExceptions: true, headers: { 'Accept-Language': 'fr,ar;q=0.8,en;q=0.5' }
      }).getContentText();
      const m = html.match(/"captionTracks":(\[.*?\])/);
      if (m) {
        const tracks = JSON.parse(m[1]);
        const tk = tracks.find(x => /^(fr|ar)/.test(x.languageCode)) || tracks[0];
        if (tk && tk.baseUrl) {
          const xml = UrlFetchApp.fetch(tk.baseUrl, { muteHttpExceptions: true }).getContentText();
          const re = /<text start="([\d.]+)"[^>]*>([\s\S]*?)<\/text>/g;
          let r;
          while ((r = re.exec(xml))) {
            const txt = r[2].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
            if (txt) lines += Math.floor(parseFloat(r[1])) + '|' + txt + '\n';
          }
        }
      }
    } catch (e) {}
    try { cache.put('tr2_' + id, lines.slice(0, 95000), 21600); } catch (e) {}
  }
  if (!lines) return '';
  const all = lines.split('\n').filter(Boolean).map(l => { const i = l.indexOf('|'); return { s: +l.slice(0, i), x: l.slice(i + 1) }; });
  const now = Number(t) || 0;
  const win = now > 0 ? all.filter(c => c.s >= now - 120 && c.s <= now + 240) : all;
  return win.map(c => c.x).join(' ').slice(0, 7000);
}
