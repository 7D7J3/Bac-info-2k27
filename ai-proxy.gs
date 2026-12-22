/**
 * ai-proxy.gs — Prof IA (Claude) pour Bac-info-2k27
 * À AJOUTER comme NOUVEAU FICHIER dans le même projet Apps Script que drive-pdfs.gs
 * (Fichiers + > Script > nom "ai-proxy"), puis :
 *   1. Paramètres du projet (⚙) > Propriétés du script > Ajouter :
 *        ANTHROPIC_KEY = sk-ant-....   (ta clé API, elle reste secrète côté Google)
 *   2. Déployer > Gérer les déploiements > ✏️ > Version : "Nouvelle version" > Déployer
 *      (l'URL /exec reste la même)
 *
 * NB : doGet() existe déjà dans drive-pdfs.gs (liste des PDF). Ici on ajoute doPost().
 */
const AI_MODEL = 'claude-haiku-5-5';
const AI_DAILY_LIMIT = 600;       // nb max de questions / jour pour TOUT le site (anti-abus)
const AI_MAX_TOKENS = 800;

const BASE_RULES =
  "Tu es un prof particulier IA pour un élève tunisien qui prépare le Bac Sciences de l'informatique (promo 2027). " +
  "Réponds dans la langue de l'élève : si il écrit en derja tunisienne (arabe ou lettres latines), réponds en derja simple avec les termes techniques en français ; sinon en français. " +
  "Suis le programme officiel tunisien de la 4ème année Sciences de l'informatique et ses conventions (notations, vocabulaire, méthodes de rédaction attendues au Bac). " +
  "Si tu n'es pas sûr qu'un point fait partie du programme, dis-le au lieu d'inventer. " +
  "Explique étape par étape et avec des exemples courts. Pour un exercice, guide d'abord l'élève (indices, méthode) avant de donner la solution complète, sauf s'il la demande. " +
  "Reste dans la matière ; si la question est hors sujet, ramène poliment vers le cours. Réponses concises (pas de long pavé).";

const SUBJECT_PROMPTS = {
  "Algo & Programmation":
    "Matière : Algorithmique et Programmation. Utilise les conventions tunisiennes : tableau de déclaration des objets (T.D.O), algorithme avec Début/Fin, " +
    "sous-programmes (procédures/fonctions), structures de données (tableaux, enregistrements, fichiers), tris, recherches, récursivité, interface graphique, et le langage Python tel qu'enseigné au Bac.",
  "Mathématiques":
    "Matière : Mathématiques (section Sciences de l'informatique). Suis le programme tunisien du Bac : suites, limites et continuité, dérivabilité, fonctions logarithme et exponentielle, calcul intégral, nombres complexes, arithmétique, probabilités, géométrie dans l'espace, selon le programme de cette section. Rédige comme on le demande au Bac (justifications, théorèmes cités).",
  "Physique & Chimie":
    "Matière : Physique et Chimie (Bac Sciences de l'informatique). Suis le programme tunisien : par exemple oscillations électriques et mécaniques, dipôles RC/RL/RLC, ondes, atome et noyau, cinétique et équilibres chimiques, acides et bases, selon le programme de la section. Donne les formules avec leurs unités et rédige les calculs proprement.",
  "STI (Mme Salma)":
    "Matière : STI (Systèmes et Technologies de l'Information), cours de Mme Salma : bases de données (modèle relationnel, SQL), développement web (HTML/CSS/JavaScript/PHP), travaux théoriques et pratiques du Bac, selon le programme tunisien.",
  "STI (Mr Omar)":
    "Matière : STI (Systèmes et Technologies de l'Information), cours de Mr Omar : bases de données et SGBD (modèle relationnel, LDD/LMD, SQL), web (HTML/CSS/JavaScript/PHP), travaux théoriques et pratiques du Bac, selon le programme tunisien."
};

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const subjPrompt = SUBJECT_PROMPTS[body.subject];
    if (!subjPrompt) return json_({ error: 'Matière inconnue.' });

    // messages : alternance user/assistant, commence par user, 10 derniers, 2000 caractères max chacun
    let msgs = (Array.isArray(body.messages) ? body.messages : [])
      .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
      .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }))
      .slice(-10);
    while (msgs.length && msgs[0].role !== 'user') msgs.shift();
    if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return json_({ error: 'Message vide.' });

    // limite quotidienne globale
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    const props = PropertiesService.getScriptProperties();
    const day = Utilities.formatDate(new Date(), 'Africa/Tunis', 'yyyy-MM-dd');
    const key = 'cnt_' + day;
    const n = Number(props.getProperty(key) || 0);
    if (n >= AI_DAILY_LIMIT) { lock.releaseLock(); return json_({ error: "Limite quotidienne atteinte, réessaie demain." }); }
    props.setProperty(key, String(n + 1));
    lock.releaseLock();

    const video = String(body.video || '').slice(0, 200);
    const system = BASE_RULES + '\n\n' + subjPrompt +
      (video ? '\n\nL\'élève regarde actuellement la vidéo : « ' + video + ' ». Si sa question s\'y rapporte, base-toi sur ce chapitre.' : '');

    const res = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      headers: {
        'x-api-key': PropertiesService.getScriptProperties().getProperty('ANTHROPIC_KEY'),
        'anthropic-version': '2023-06-01'
      },
      payload: JSON.stringify({ model: AI_MODEL, max_tokens: AI_MAX_TOKENS, system: system, messages: msgs })
    });
    const data = JSON.parse(res.getContentText());
    if (res.getResponseCode() !== 200) return json_({ error: 'Erreur IA (' + res.getResponseCode() + ').' });
    const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n');
    return json_({ reply: text });
  } catch (err) {
    return json_({ error: 'Erreur serveur.' });
  }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
