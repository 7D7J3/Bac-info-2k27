/**
 * drive-pdfs.gs — Google Apps Script (à déployer UNE fois)
 * Renvoie l'arborescence des PDF du dossier Drive "bac info 2K27" :
 *   matière  >  trimestre  >  (chapitre)  >  fichiers PDF
 *
 * Étapes :
 *  1. https://script.google.com  >  Nouveau projet  >  colle ce code (remplace tout)
 *  2. Déployer  >  Nouveau déploiement  >  type "Application Web"
 *       Exécuter en tant que : Moi        Qui a accès : Tout le monde
 *  3. Autorise l'accès Drive, puis copie l'URL (finit par /exec)
 *  4. Colle cette URL dans docs.js (constante DOCS_URL) — ou envoie-la moi.
 *  5. Dans Drive : le dossier doit être partagé "Tous les utilisateurs disposant du lien".
 */
const ROOT_ID = '1HrnLqdddapL-Am_S5Bz-iMJTHCmZx1gp';

function doGet(e) {
  const refresh = e && e.parameter && e.parameter.refresh === '1';
  const cache = CacheService.getScriptCache();
  if (!refresh) {
    const hit = cache.get('tree');
    if (hit) return out_(hit);
  }
  const json = JSON.stringify(tree_(DriveApp.getFolderById(ROOT_ID)));
  try { cache.put('tree', json, 600); } catch (err) {}   // 10 min (ignoré si trop gros)
  return out_(json);
}

function out_(json) {
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function tree_(folder) {
  const files = [];
  const it = folder.getFilesByType(MimeType.PDF);
  while (it.hasNext()) { const f = it.next(); files.push({ id: f.getId(), name: f.getName().replace(/\.pdf$/i, '') }); }
  const folders = [];
  const fi = folder.getFolders();
  while (fi.hasNext()) folders.push(tree_(fi.next()));
  const by = (a, b) => a.name.localeCompare(b.name, 'fr', { numeric: true });
  files.sort(by); folders.sort(by);
  return { name: folder.getName(), files: files, folders: folders };
}
