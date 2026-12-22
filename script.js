// Database Kamla mta3 les cours (194 Vidéos)
const coursesData = {
    "Algo & Programmation": {
        "Rappel 2ème et 3ème": ["K5JXPhnLRgk", "anUmFPScezU", "9ClIgr3c0MA", "FAIczg82_S8", "bJOl8Gpijyk", "6RFddI0YWYg", "VUw0jI3QoO4"],
        "Trimestre 1": ["LsSBHXYKaac", "hfTkdp0UmfQ", "tL-y0NPxcbM", "bi-7zW2drJY", "InDFw85-mN8", "Y-7voDpFFpQ", "1t5q-BtpHiM", "24gXLZ0-tL8", "doehlCKXVIs", "wIT2BbFYmvs", "V6e7GcFVT3s", "zgGEGCTn4bg", "1ruppPqt3KY", "isRvFA8QbiU", "B54jAXctkBs", "cDR8asFb5as", "uzqtK7IhX04", "nlbmCQkZQHc", "4b8OPM93MH8"],
        "Trimestre 2": ["9lxnnV171Ts", "KFW-xCngdC0", "XdVqkVmHNPQ", "x54HPYyElHY", "9R_BeAGeIzo", "vJcMFAAxlow", "dR8iww78pFQ", "jz-9xDOAAXo", "zhOiRgP5gDc", "c0Lv5P9R1Ks", "u9dHK5Yj718", "pG_d-d9NyT4", "5DPs2PTkLFU", "UFx-5k9weVU", "mtt2j261WHk", "4aoZe8DdCdc"],
        "Trimestre 3": ["LN3BePic4ZA", "ai3pgdcN438", "azsNLQxkiJw", "-i21Pi9EJhM", "DR_iukhe3zU", "-s_wQEyoU8Q", "VjvekSMvsW4", "EYGiRrctT-A", "w03ZUo4WjXw"],
        "Interface Graphique": ["9ACP7VLEd0s", "fYvTpQY0ol8", "trhCJTxRdeg", "AKR8-0rUwt8", "vfU9GYUSxyQ", "upBeJIeuB_I", "qKkzKXkct9w", "sVv-V8MexcY", "cMUf4ETzRv4", "y9ro35BGDkM", "PbqCrKkItHw", "v6dUDS6lqkY", "6bnr1y5gCuA", "DIFpuR4shas", "xMv-UFwJg_M", "3bgEDUWRdQ8", "maT-9UO1NWg", "yqStV_JJD4Y", "ZZnSAFZhbso"]
    },
    "Mathématiques": {
        "Trimestre 1": ["wRDKMs8_z3A", "4syFXHGbzpg", "XAQ9-hfTygo", "scWTkw1iU4o", "jh1xun9boZ4", "74nTDiO34EE", "-GMiKisOTmk", "NWGUrAkJGwI", "ynbE18DkuB8", "AaZZ2hNSyFM", "C5wldBYUUhY", "ME9qVYPG02k", "lWXKeBOCdSA", "i1fqvWiVIvA", "YNB8PGM5IPc", "mX3y12i-nmc", "1IeHHca_F18", "cMv7nFtHpGg", "oQw8cGdGbYQ"],
        "Trimestre 2": ["LLqUvqxbIFk", "CNIvYQefF-c", "t0CK3zqTdiw", "8QBYx_kZyso", "w2qg0t8anRs", "BcHwkOL6ty0", "FG6gQLiA6Kk", "faShoxwYfdk", "PY6ZipSH8mE", "dyQBWEQEMvo", "uYVFPjKnLMc", "L5Ob5zQZWx8", "zx-D5iWcbr0"],
        "Trimestre 3": ["egToxKxTGWU", "0faFMobSWVU", "ZZeVQkiupIw", "5rEKeLpJHug", "U1KSb815cMI", "k7P6jNNg3ik", "R3LSIig28Fc", "PuYGqCr2Xug", "1q7bMphKX1o", "lgcPyoIdNgs", "WMQOtQqsYZU", "93cWjvS9PsU", "OeekX0G6Xcc", "VpZ2jvY9Uy4", "y49ZNuE2qrw", "Un_E9putrXE"]
    },
    "Physique & Chimie": {
        "Physique T1": ["hAH0U4yJdU8", "_p5-lXf62_E", "mj6U1ZniGLM", "mIsIOa9zpGo", "KYOXitzanaA", "75he0zLHMvk", "pBpeLKX_6b8", "5YTGWRWZ_gc", "F7jaUv0uMAo", "Q1epnmMbeOI", "2riqdA1YaHM", "yU1367szj-w", "Ga-5IK1FY0E", "PWrSoz92sLw"],
        "Chimie": ["3SLmnbcuGpU", "0uTizl9xFcw", "PRXzJl25UFw", "aJsvzYq3XQQ", "OyFA5vu8GpI", "gHbkgvI97Xo", "PnXgRwmm4Lg", "cZTJsQIvnCk"],
        "Physique T2": ["QO7DpvLqKxo", "w1CnIZu7C6w", "fJ0FgMaLw-k", "yYzrIDRq4-0", "v8qB4Kpb3q0", "c4Aag9lW8eY", "2lSVuGnXKUI", "VXiGGajRF0U", "PTqjpNHkw4c"],
        "Physique T3": ["MyGyv33UdNM", "91fzBx7kwJI", "a7t2R2tAB9g", "TamioYQ8nw4", "dlW08Fb2R-Q", "Zn0FvSwuAOA", "7qMDHfahHEg", "n2sdDsv945Q"],
        "Révision Physique": ["rIOrdrDqHtc", "sbG0CTUDNMc", "KXGlETTi1Mk", "dnH461AvNvU", "eeCoMgMMKxc", "0Q7xDpphMaQ", "HOA7C74v23s", "tXTD9qtkiBU"]
    },
    "STI (Mme Salma)": {
        "BD": ["nOhQ8yOtwPo", "lUhWMzL8ucU", "CLq5J17d5fs", "p7rgqUvu9pc"],
        "Web (HTML/CSS/JS/PHP)": ["Nfq9zm4HM2I", "bDkgeJYFZaE", "yjiCpP0seEQ", "SbxSIwjWuaE"],
        "Pratique": ["FDOb8ZYAddA", "My6UdlP8Xj0", "4z54sW9FBII", "MPBhS5toq1w", "-qan0Tu6rnY", "jwNIphYng-8", "qvCqSFXyGYI", "Dhtuhd1zrW0", "fFa1N5adyh0"],
        "Théorique": ["FDOb8ZYAddA", "4z54sW9FBII", "-qan0Tu6rnY", "-nP0ZrLrG9E", "OF3a-CC46_w", "O3XGz1J0Dcc", "h_bGVQiI3IU", "Gm2TyqhvfqM", "Y6bnNTL43s0", "mnSoV40flEs", "tqIw3mPrJ3I", "trSYAbJUOe4"],
        "Bac Théorique": ["d6OMU17xZxY", "sDbrZgSqeN0", "7S431jh8oeU", "f0ECdu6HCyk", "Dw_-BAL150Q", "3AxqpmcWPlA", "zt1mSFZeSlQ", "dZLWACXnw34", "KrlpdsHyTIM", "rVlDHxJyWT4", "12ZQ6wjV37s", "Eoc34yrKotM"],
        "Bac Pratique": ["-nP0ZrLrG9E", "WHQfkfHvt44", "neFED6AEPME", "VSesY9Z2VWk", "8wikOQI3308", "e4OXXqdV3YY", "rVlDHxJyWT4", "6GecxuDL0B0", "12ZQ6wjV37s", "TUgBdRIAUQo", "IaIhkjl3I6k", "YiXVdEpbASM"]
    },
    "STI (Mr Omar)": {
        "Notion BD & SGBD": ["-nP0ZrLrG9E", "WHQfkfHvt44", "neFED6AEPME", "VSesY9Z2VWk", "8wikOQI3308", "e4OXXqdV3YY", "rVlDHxJyWT4", "6GecxuDL0B0", "12ZQ6wjV37s", "TUgBdRIAUQo", "IaIhkjl3I6k", "YiXVdEpbASM"],
        "Structure BD": ["4OlPIQ67Xso"],
        "LDD & LMD": ["6wBvSPaU7W8", "paa0f4AMVXU", "2v8AsZV-Arg", "a5mRCa3r85A"],
        "Web & JS": ["htmsE7aW96A", "MJ2RaGQ-q-U", "qu2K_TwXGf4", "2YvgPaKVfco", "6dnat3KjtLY", "30ytYN09wbY", "_3xe8JCYE8U", "FhWz9q9c0jk", "fbWl54vPNEI"],
        "PHP": ["J9EBhF6XzXA", "YTycfNlhuhM", "gyb22p5MJNE"],
        "Travaux Théoriques": ["6MJ4c8y3ysE", "KRY_Lrp0CHs", "gikuP_vv_cc", "gk1v0I-AU8k", "1bl701dCbpo", "Ylik9HJsLlA", "T7oImSYEBdo", "lvSO3syMRAU", "KrlpdsHyTIM", "d0Ci6C44yYc"],
        "Travaux Pratiques": ["-g-dXug1PZQ", "VBAoxqZ2YBo", "T5tltq3_7BI", "r5OqVrBpxuI", "XT-E6v3gPlM", "chMX5NroGvk", "bX_9f112k8g", "PuwGm11bxtg"],
        "Révision STI": ["1cKLkCQiz3A", "BNiew7n0-Mg"]
    }
};

// URL الجديد متاع الـ Apps Script
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzAd7S5kJ2Q6wR_u_-Tlrw55tXg0b0THZS82eKgNM-_C4zBgIAMmGGMyqG94B7L_29M/exec";

// Mapping matière -> page (utilisé par le bandeau "Reprendre où j'étais" de l'accueil)
const subjectPages = {
    "Algo & Programmation": "prog.html",
    "Mathématiques": "math.html",
    "Physique & Chimie": "physique.html",
    "STI (Mme Salma)": "sti-salma.html",
    "STI (Mr Omar)": "sti-omar.html"
};

// URL du Web App Google Apps Script qui gère les NOTES PARTAGÉES.
// (déploiement séparé de SCRIPT_URL — même Code.gs, mais nouvelle URL générée
// lors de la création du nouveau déploiement)
const NOTES_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzlzSl5LCSG33gIdq1zTl5cFLo4Fkd3rGtN_dUOEdX0pU_8pXf4mZ5J8C2K1OC4Hovk/exec";

// Date du Bac (session Tunisie) — le ministère n'a pas encore publié le calendrier 2027,
// cette date est une estimation à ajuster dès que le calendrier officiel sort.
const BAC_DATE = new Date('2027-06-02T08:00:00');

function updateBacCountdown() {
    const chips = document.querySelectorAll('.countdown-chip');
    if (!chips.length) return;
    const diffDays = Math.ceil((BAC_DATE - new Date()) / 86400000);
    const text = diffDays > 0 ? `⏳ J-${diffDays} avant le Bac` : `💪 Bonne chance pour le Bac !`;
    chips.forEach(chip => chip.textContent = text);
}

// Anti-Inspect Protection
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('keydown', e => {
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && ['I','J','C','i','j','c'].includes(e.key)) || (e.ctrlKey && ['u','U','s','S'].includes(e.key))) {
        e.preventDefault();
        return false;
    }
});

// Auto Logout at Midnight (00:00)
function checkMidnightLogout() {
    const lastLoginDate = localStorage.getItem('loginDate');
    const todayDate = new Date().toDateString();

    if (lastLoginDate && lastLoginDate !== todayDate) {
        logoutUser();
    }
}
setInterval(checkMidnightLogout, 10000);

function logoutUser() {
    localStorage.removeItem('bacInfoAccessGranted');
    localStorage.removeItem('loginDate');
    localStorage.removeItem('userName');
    location.reload();
}

// Load YouTube API
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

var player;
var isPlaying = false;
var playerReady = false;
let isUserDragging = false;
let generatedCode = "";
let currentEmailAttempt = "";
let currentNameAttempt = "";
let currentVideoId = "";
let progressTimer = null;
const speeds = [1, 1.25, 1.5, 1.75, 2];
let currentSpeedIndex = 0;

function onYouTubeIframeAPIReady() {
    const currentSubject = document.body.getAttribute('data-subject');
    if (currentSubject && coursesData[currentSubject]) {
        const firstChapter = Object.keys(coursesData[currentSubject])[0];
        currentVideoId = coursesData[currentSubject][firstChapter][0];
    }

    if (document.getElementById('player')) {
        player = new YT.Player('player', {
            height: '100%',
            width: '100%',
            videoId: currentVideoId || 'K5JXPhnLRgk',
            playerVars: {
                'controls': 0,
                'disablekb': 1,
                'modestbranding': 1,
                'rel': 0,
                'playsinline': 1
            },
            events: {
                'onReady': () => playerReady = true,
                'onStateChange': onPlayerStateChange
            }
        });
        loadNotesForVideo(currentVideoId || 'K5JXPhnLRgk');
    }
}

function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
        isPlaying = true;
        startTrackingProgress();
    } else {
        isPlaying = false;
        stopTrackingProgress();
    }
}

function startTrackingProgress() {
    stopTrackingProgress();
    progressTimer = setInterval(() => {
        if (!isUserDragging && playerReady && player && typeof player.getCurrentTime === 'function' && typeof player.getDuration === 'function') {
            const currentTime = player.getCurrentTime();
            const duration = player.getDuration();

            if (duration > 0) {
                const percentage = (currentTime / duration) * 100;
                updateUIProgress(currentTime, duration, percentage);
            }
        }
    }, 500);
}

function stopTrackingProgress() {
    if (progressTimer) clearInterval(progressTimer);
}

function formatTime(sec) {
    let m = Math.floor(sec / 60);
    let s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function updateUIProgress(current, duration, percentage) {
    const progressBar = document.getElementById('progressBar');
    const timeDisplay = document.getElementById('timeDisplay');
    const badge = document.getElementById(`badge-${currentVideoId}`);

    if (progressBar && !isUserDragging) progressBar.value = percentage;
    if (timeDisplay) timeDisplay.textContent = `${formatTime(current)} / ${formatTime(duration)}`;

    if (badge) {
        badge.textContent = `${Math.floor(percentage)}%`;
        badge.classList.remove('badge-red', 'badge-orange', 'badge-green');
        if (percentage < 40) badge.classList.add('badge-red');
        else if (percentage < 80) badge.classList.add('badge-orange');
        else badge.classList.add('badge-green');
    }
}

// Display Name Function — n7ib fih w yestaamel ki l'esm mawjoud fi localStorage
// (jeya mel login form), 3adech ma fama prompt() ki ma fama esm.
function updateDisplayName() {
    const nameSpan = document.getElementById('usernameDisplay');
    const savedName = localStorage.getItem('userName');

    if (nameSpan) {
        nameSpan.textContent = (savedName && savedName.trim() !== '') ? savedName.trim() : 'Élève';
    }
}

// Initialization
document.addEventListener('DOMContentLoaded', function() {
    checkMidnightLogout();
    updateDisplayName();

    // Logout Button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm("Voulez-vous vraiment vous déconnecter ?")) {
                logoutUser();
            }
        });
    }

    const currentSubject = document.body.getAttribute('data-subject');
    const treeContainer = document.getElementById('subjectTree');

    if (treeContainer && currentSubject && coursesData[currentSubject]) {
        treeContainer.innerHTML = '';
        const subjectData = coursesData[currentSubject];

        for (let chapter in subjectData) {
            let chapterTitle = document.createElement('div');
            chapterTitle.className = 'chapter-heading';
            chapterTitle.innerText = chapter;
            treeContainer.appendChild(chapterTitle);

            subjectData[chapter].forEach(function(videoId, index) {
                let link = document.createElement('a');
                link.className = 'video-link';
                link.innerHTML = `
                    <span>▶ Séance ${index + 1}</span>
                    <span class="badge-status badge-red" id="badge-${videoId}">0%</span>
                `;
                link.onclick = function() { loadVideo(chapter, index + 1, videoId, link); };
                treeContainer.appendChild(link);
            });
        }
    }

    // Controls Logic
    const playBtn = document.getElementById('playPauseBtn');
    const rewindBtn = document.getElementById('rewindBtn');
    const forwardBtn = document.getElementById('forwardBtn');
    const speedBtn = document.getElementById('speedBtn');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    const progressBar = document.getElementById('progressBar');
    const playerWrapper = document.querySelector('.player-wrapper');

    if (speedBtn) {
        speedBtn.addEventListener('click', function() {
            if (playerReady && player && player.setPlaybackRate) {
                currentSpeedIndex = (currentSpeedIndex + 1) % speeds.length;
                const newSpeed = speeds[currentSpeedIndex];
                player.setPlaybackRate(newSpeed);
                speedBtn.innerText = `⚡ ${newSpeed}x`;
            }
        });
    }

    if (fullscreenBtn && playerWrapper) {
        fullscreenBtn.addEventListener('click', function() {
            if (!document.fullscreenElement) {
                playerWrapper.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        });
    }

    if (progressBar) {
        progressBar.addEventListener('mousedown', () => isUserDragging = true);
        progressBar.addEventListener('touchstart', () => isUserDragging = true);

        const handleSeek = function() {
            if (playerReady && player && player.getDuration) {
                const targetPercent = parseFloat(this.value);
                const targetTime = (player.getDuration() * targetPercent) / 100;
                player.seekTo(targetTime, true);
            }
        };

        progressBar.addEventListener('input', handleSeek);
        progressBar.addEventListener('change', handleSeek);
        progressBar.addEventListener('mouseup', () => isUserDragging = false);
        progressBar.addEventListener('touchend', () => isUserDragging = false);
    }

    if (playBtn) playBtn.addEventListener('click', togglePlay);
    if (rewindBtn) rewindBtn.addEventListener('click', () => seekRelative(-10));
    if (forwardBtn) forwardBtn.addEventListener('click', () => seekRelative(10));

    // Auth : si pas connecté -> signup.html (login/signup/Google/code gérés dans auth.js)
    if (localStorage.getItem('bacInfoAccessGranted') !== 'true') {
        location.replace('signup.html');
        return;
    }
    unlockPlatform();

    // Note form (partagée avec tout le monde, avec le nom de l'auteur)
    const noteForm = document.getElementById('noteForm');
    if (noteForm) {
        noteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = document.getElementById('noteInput');
            const text = input.value.trim();
            if (!text || !currentVideoId) return;
            const name = localStorage.getItem('userName') || 'Élève';

            fetch(NOTES_SCRIPT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ videoId: currentVideoId, name: name, text: text })
            }).then(() => {
                input.value = '';
                loadNotesForVideo(currentVideoId);
            }).catch(() => alert("Erreur lors de l'envoi de la note."));
        });
    }

    // Documents PDF : recherche + modal de preview
    const pdfsSearch = document.getElementById('pdfsSearch');
    if (pdfsSearch) {
        pdfsSearch.addEventListener('input', function() {
            renderPdfItems(this.value);
        });
    }

    const pdfPreviewClose = document.getElementById('pdfPreviewClose');
    if (pdfPreviewClose) pdfPreviewClose.addEventListener('click', closePdfPreview);

    const pdfPreviewModal = document.getElementById('pdfPreviewModal');
    if (pdfPreviewModal) {
        pdfPreviewModal.addEventListener('click', function(e) {
            if (e.target === pdfPreviewModal) closePdfPreview();
        });
    }

    showResumeBannerIfAny();
    showHomeResumeBanner();
    updateBacCountdown();
    loadPdfsForSubject();
});

// ---------- "Reprendre où j'étais" ----------
function saveResumePoint(chapter, index, videoId) {
    const subject = document.body.getAttribute('data-subject');
    if (!subject) return;
    const point = { subject, chapter, index, videoId, ts: Date.now() };
    localStorage.setItem('lastWatched_' + subject, JSON.stringify(point));
    localStorage.setItem('lastWatchedGlobal', JSON.stringify(point));
}

function showResumeBannerIfAny() {
    const subject = document.body.getAttribute('data-subject');
    const banner = document.getElementById('resumeBanner');
    if (!subject || !banner) return;
    const raw = localStorage.getItem('lastWatched_' + subject);
    if (!raw) return;
    try {
        const point = JSON.parse(raw);
        document.getElementById('resumeLabel').textContent = `${point.chapter} — Séance ${point.index}`;
        banner.style.display = 'flex';
        document.getElementById('resumeBtn').onclick = function() {
            const badge = document.getElementById('badge-' + point.videoId);
            const linkEl = badge ? badge.closest('.video-link') : null;
            loadVideo(point.chapter, point.index, point.videoId, linkEl);
            banner.style.display = 'none';
        };
    } catch (e) { /* données corrompues, on ignore */ }
}

function showHomeResumeBanner() {
    const banner = document.getElementById('resumeBannerHome');
    if (!banner) return;
    const raw = localStorage.getItem('lastWatchedGlobal');
    if (!raw) return;
    try {
        const point = JSON.parse(raw);
        const page = subjectPages[point.subject];
        if (!page) return;
        document.getElementById('resumeLabelHome').textContent = `${point.subject} — ${point.chapter} — Séance ${point.index}`;
        document.getElementById('resumeLinkHome').href = page;
        banner.style.display = 'flex';
    } catch (e) { /* données corrompues, on ignore */ }
}

// ---------- Notes partagées (visibles par tout le monde, avec nom de l'auteur) ----------
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
}

function loadNotesForVideo(videoId) {
    const list = document.getElementById('notesList');
    if (!list) return;

    if (!NOTES_SCRIPT_URL || NOTES_SCRIPT_URL.indexOf('COLLEZ_ICI') === 0) {
        list.innerHTML = '<p class="notes-empty">Notes partagées pas encore configurées côté admin.</p>';
        return;
    }

    list.innerHTML = '<p class="notes-empty">Chargement des notes...</p>';
    fetch(NOTES_SCRIPT_URL + '?videoId=' + encodeURIComponent(videoId))
        .then(res => res.json())
        .then(notes => {
            if (!notes || !notes.length) {
                list.innerHTML = '<p class="notes-empty">Aucune note pour cette séance — sois le premier à en ajouter une !</p>';
                return;
            }
            list.innerHTML = notes.map(n => `
                <div class="note-item">
                    <span class="note-author">${escapeHtml(n.name || 'Élève')}</span>
                    <p class="note-text">${escapeHtml(n.text)}</p>
                </div>
            `).join('');
        })
        .catch(() => { list.innerHTML = '<p class="notes-empty">Impossible de charger les notes pour le moment.</p>'; });
}

// ---------- Documents PDF (cours / séries / corrections), gérés depuis le Google Sheet "PDFs" ----------
let allPdfItems = [];

function getPdfIcon(title) {
    const t = (title || '').toLowerCase();
    if (t.indexOf('correc') !== -1) return '✅';
    if (t.indexOf('série') !== -1 || t.indexOf('serie') !== -1 || t.indexOf('exercice') !== -1) return '📝';
    if (t.indexOf('cours') !== -1) return '📘';
    return '📁';
}

function extractDriveId(link) {
    const folderMatch = (link || '').match(/\/folders\/([a-zA-Z0-9_-]+)/);
    if (folderMatch) return { id: folderMatch[1], type: 'folder' };
    const fileMatch = (link || '').match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileMatch) return { id: fileMatch[1], type: 'file' };
    return null;
}

function buildPreviewUrl(link) {
    const parsed = extractDriveId(link);
    if (!parsed) return null;
    if (parsed.type === 'folder') {
        return 'https://drive.google.com/embeddedfolderview?id=' + parsed.id + '#grid';
    }
    return 'https://drive.google.com/file/d/' + parsed.id + '/preview';
}

function openPdfPreview(link, title) {
    const modal = document.getElementById('pdfPreviewModal');
    const frame = document.getElementById('pdfPreviewFrame');
    const titleEl = document.getElementById('pdfPreviewTitle');
    const openLink = document.getElementById('pdfPreviewOpenLink');
    if (!modal || !frame) return;

    frame.src = buildPreviewUrl(link) || '';
    if (titleEl) titleEl.textContent = title || 'Document';
    if (openLink) openLink.href = link;
    modal.style.display = 'flex';
}

function closePdfPreview() {
    const modal = document.getElementById('pdfPreviewModal');
    const frame = document.getElementById('pdfPreviewFrame');
    if (modal) modal.style.display = 'none';
    if (frame) frame.src = '';
}

function renderPdfItems(filterText) {
    const container = document.getElementById('pdfsList');
    const countEl = document.getElementById('pdfsCount');
    if (!container) return;

    const filter = (filterText || '').toLowerCase().trim();
    const filtered = !filter ? allPdfItems : allPdfItems.filter(it =>
        (it.chapter || '').toLowerCase().indexOf(filter) !== -1 ||
        (it.title || '').toLowerCase().indexOf(filter) !== -1
    );

    if (countEl) {
        countEl.textContent = allPdfItems.length
            ? `(${allPdfItems.length} document${allPdfItems.length > 1 ? 's' : ''})`
            : '';
    }

    if (!filtered.length) {
        container.innerHTML = `<p class="notes-empty">${allPdfItems.length ? 'Aucun document ne correspond à ta recherche.' : 'Aucun document ajouté pour cette matière pour le moment.'}</p>`;
        return;
    }

    const byChapter = {};
    filtered.forEach(it => {
        const chapter = it.chapter || 'Général';
        if (!byChapter[chapter]) byChapter[chapter] = [];
        byChapter[chapter].push(it);
    });

    container.innerHTML = Object.keys(byChapter).map(chapter => `
        <div class="pdf-chapter">
            <div class="pdf-chapter-title">${escapeHtml(chapter)}</div>
            <div class="pdf-links">
                ${byChapter[chapter].map(it => `
                    <button type="button" class="pdf-link" data-link="${escapeHtml(it.link)}" data-title="${escapeHtml(it.title || 'Document')}">
                        ${getPdfIcon(it.title)} ${escapeHtml(it.title || 'Document')}
                    </button>
                `).join('')}
            </div>
        </div>
    `).join('');

    container.querySelectorAll('.pdf-link').forEach(btn => {
        btn.addEventListener('click', () => openPdfPreview(btn.getAttribute('data-link'), btn.getAttribute('data-title')));
    });
}

function loadPdfsForSubject() {
    const container = document.getElementById('pdfsList');
    const subject = document.body.getAttribute('data-subject');
    if (!container || !subject) return;

    if (!NOTES_SCRIPT_URL || NOTES_SCRIPT_URL.indexOf('COLLEZ_ICI') === 0) {
        container.innerHTML = '<p class="notes-empty">Documents pas encore configurés côté admin.</p>';
        return;
    }

    container.innerHTML = '<p class="notes-empty">Chargement des documents...</p>';
    fetch(NOTES_SCRIPT_URL + '?type=pdfs&subject=' + encodeURIComponent(subject))
        .then(res => res.json())
        .then(items => {
            allPdfItems = items || [];
            renderPdfItems('');
        })
        .catch(() => { container.innerHTML = '<p class="notes-empty">Impossible de charger les documents pour le moment.</p>'; });
}

function loadVideo(chapter, index, id, element) {
    currentVideoId = id;
    _durAdSince = 0;
    const videoTitle = document.getElementById('videoTitle');
    if (videoTitle) videoTitle.innerText = `${chapter} ➔ Séance ${index}`;

    document.querySelectorAll('.video-link').forEach(l => l.classList.remove('active-link'));
    if (element) element.classList.add('active-link');

    if (playerReady && player && player.loadVideoById) {
        player.loadVideoById(id);
    }

    saveResumePoint(chapter, index, id);
    loadNotesForVideo(id);
}

function seekRelative(seconds) {
    if (playerReady && player && player.getCurrentTime) {
        player.seekTo(player.getCurrentTime() + seconds, true);
    }
}

function togglePlay() {
    if (playerReady && player) {
        if (isPlaying) player.pauseVideo();
        else player.playVideo();
    }
}

function unlockPlatform() {
    let modal = document.getElementById('loginModal');
    if (modal) modal.style.display = 'none';
}


// =====================================================================
//  AJOUTS : thème clair/sombre, progression par vidéo, rappel du Bac
// =====================================================================

// ---------- Thème ----------
function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('theme', t);
    const b = document.getElementById('themeBtn');
    if (b) b.textContent = t === 'light' ? '🌙' : '☀️';
}
applyTheme(localStorage.getItem('theme') || 'dark');

// ---------- Progression par vidéo (sauvegardée par élève) ----------
function progressKey() { return 'progress_' + (localStorage.getItem('userEmail') || 'anon'); }

function getProgress() {
    try { return JSON.parse(localStorage.getItem(progressKey())) || {}; } catch (e) { return {}; }
}

// retourne true si la vidéo vient de passer à "vue" (>= 90%)
function setProgress(id, pct) {
    const p = getProgress();
    const v = Math.floor(pct);
    const before = p[id] || 0;
    if (v <= before) return false;
    p[id] = v;
    localStorage.setItem(progressKey(), JSON.stringify(p));
    return before < 90 && v >= 90;
}

function paintBadge(badge, pct) {
    badge.textContent = pct >= 90 ? '✓' : pct + '%';
    badge.classList.remove('badge-red', 'badge-orange', 'badge-green');
    badge.classList.add(pct < 40 ? 'badge-red' : (pct < 80 ? 'badge-orange' : 'badge-green'));
}

function refreshVideoBadges(id) {
    const pct = getProgress()[id] || 0;
    document.querySelectorAll('[id="badge-' + id + '"]').forEach(b => paintBadge(b, pct));
}

// "Chapitre — x/y vues" dans la sidebar
function updateChapterCounters() {
    const tree = document.getElementById('subjectTree');
    if (!tree) return;
    const prog = getProgress();
    let heading = null, done = 0, total = 0;
    const flush = () => {
        if (!heading) return;
        const title = heading.getAttribute('data-title');
        heading.textContent = title + '  ·  ' + done + '/' + total + (done === total && total > 0 ? ' ✓' : '');
    };
    Array.from(tree.children).forEach(el => {
        if (el.classList.contains('chapter-heading')) {
            flush();
            heading = el; done = 0; total = 0;
            if (!el.getAttribute('data-title')) el.setAttribute('data-title', el.textContent);
        } else if (el.classList.contains('video-link')) {
            total++;
            const badge = el.querySelector('.badge-status');
            const vid = badge ? badge.id.replace('badge-', '') : '';
            if ((prog[vid] || 0) >= 90) done++;
        }
    });
    flush();
}

// on enveloppe updateUIProgress (appelée toutes les 500ms pendant la lecture)
const _origUpdateUIProgress = updateUIProgress;
updateUIProgress = function (current, duration, percentage) {
    _origUpdateUIProgress(current, duration, percentage);
    if (!currentVideoId) return;
    const justDone = setProgress(currentVideoId, percentage);
    refreshVideoBadges(currentVideoId);
    if (justDone) updateChapterCounters();
};

// ---------- Accueil : progression par matière + rappel Bac ----------
function uniqueVideos(subject) {
    const set = new Set();
    Object.values(coursesData[subject] || {}).forEach(arr => arr.forEach(v => set.add(v)));
    return Array.from(set);
}

function renderHomeExtras() {
    const grid = document.querySelector('.subjects-grid');
    if (!grid) return;
    const prog = getProgress();
    const all = new Set(), allDone = new Set();

    document.querySelectorAll('.subject-card').forEach(card => {
        const href = card.getAttribute('href');
        const subject = Object.keys(subjectPages).find(k => subjectPages[k] === href);
        if (!subject) return;
        const vids = uniqueVideos(subject);
        const done = vids.filter(v => (prog[v] || 0) >= 90);
        vids.forEach(v => all.add(v));
        done.forEach(v => allDone.add(v));
        const pct = vids.length ? Math.round(done.length / vids.length * 100) : 0;
        const box = document.createElement('div');
        box.className = 'subj-progress';
        box.innerHTML = '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
                        '<small>' + done.length + '/' + vids.length + ' séances · ' + pct + '%</small>';
        card.appendChild(box);
    });

    const days = Math.ceil((BAC_DATE - new Date()) / 86400000);
    const remaining = all.size - allDone.size;
    const rem = document.createElement('div');
    rem.className = 'bac-reminder';
    if (days <= 0) {
        rem.textContent = '💪 Bonne chance pour le Bac !';
    } else if (remaining <= 0) {
        rem.textContent = '🎉 Bravo ! Tu as terminé toutes les séances. Continue à réviser avant le Bac (J-' + days + ').';
    } else {
        const perWeek = Math.ceil(remaining / Math.max(days / 7, 1));
        rem.innerHTML = '⏰ <strong>J-' + days + '</strong> avant le Bac · il te reste <strong>' + remaining +
                        ' séances</strong> à voir, soit environ <strong>' + perWeek + ' par semaine</strong>.';
    }
    grid.parentNode.insertBefore(rem, grid);
}

// ---------- Initialisation des ajouts ----------
document.addEventListener('DOMContentLoaded', function () {
    // bouton thème dans le header
    const box = document.querySelector('header > div');
    if (box && !document.getElementById('themeBtn')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'themeBtn';
        btn.className = 'theme-btn';
        btn.title = 'Mode clair / sombre';
        btn.addEventListener('click', () => {
            applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
        });
        box.appendChild(btn);
        applyTheme(localStorage.getItem('theme') || 'dark');
    }

    // restaurer la progression dans la sidebar
    const prog = getProgress();
    document.querySelectorAll('#subjectTree .badge-status').forEach(b => {
        const pct = prog[b.id.replace('badge-', '')] || 0;
        if (pct > 0) paintBadge(b, pct);
    });
    updateChapterCounters();

    renderHomeExtras();
});


// =====================================================================
//  AJOUT : synchronisation de la progression avec le serveur
// =====================================================================
let _lastSynced = '';
let _syncTimer = null;

function _progEmail() { return localStorage.getItem('userEmail') || ''; }

function postAuth(payload) {
    return fetch(NOTES_SCRIPT_URL, { method: 'POST', body: JSON.stringify(payload), keepalive: true })
        .then(r => r.json());
}

function syncProgress() {
    _syncTimer = null;
    const email = _progEmail();
    if (!email) return;
    const raw = localStorage.getItem(progressKey()) || '{}';
    if (raw === _lastSynced) return;
    _lastSynced = raw;
    postAuth({ action: 'progress_set', email: email, progress: JSON.parse(raw) })
        .catch(() => { _lastSynced = ''; });
}

function scheduleSync() {
    if (!_syncTimer) _syncTimer = setTimeout(syncProgress, 60000);
}

// chaque fois que la progression change, on programme un envoi (max 1 par minute)
const _origSetProgress = setProgress;
setProgress = function (id, pct) {
    const r = _origSetProgress(id, pct);
    scheduleSync();
    return r;
};

// au chargement : récupérer la progression du serveur et fusionner (on garde le max)
function pullProgress() {
    const email = _progEmail();
    if (!email) return;
    postAuth({ action: 'progress_get', email: email }).then(r => {
        if (!r || r.status !== 'ok') return;
        const local = getProgress();
        let changed = false;
        Object.keys(r.progress || {}).forEach(id => {
            const v = Number(r.progress[id]) || 0;
            if (v > (local[id] || 0)) { local[id] = v; changed = true; }
        });
        if (changed) localStorage.setItem(progressKey(), JSON.stringify(local));

        document.querySelectorAll('#subjectTree .badge-status').forEach(b => {
            const pct = local[b.id.replace('badge-', '')] || 0;
            if (pct > 0) paintBadge(b, pct);
        });
        updateChapterCounters();

        document.querySelectorAll('.subj-progress, .bac-reminder').forEach(el => el.remove());
        renderHomeExtras();

        _lastSynced = '';
        scheduleSync();
    }).catch(() => {});
}

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') syncProgress();
});
window.addEventListener('pagehide', syncProgress);

document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('bacInfoAccessGranted') === 'true') pullProgress();
});


// =====================================================================
//  AJOUT : plein écran avec contrôles auto-masqués (5 s) + bouton captions
// =====================================================================
let _fsTimer = null;
let _ccOn = localStorage.getItem('ccOn') === '1';
let _ccAppliedFor = null;

function applyCaptions() {
    if (!(playerReady && player)) return;
    try {
        if (_ccOn) { player.loadModule('captions'); player.loadModule('cc'); }
        else { player.unloadModule('captions'); player.unloadModule('cc'); }
    } catch (e) {}
}

// par défaut les captions sont retirées à chaque nouvelle vidéo
const _prevUpdateUIProgress = updateUIProgress;
updateUIProgress = function (c, d, p) {
    _prevUpdateUIProgress(c, d, p);
    if (!_ccOn && _ccAppliedFor !== currentVideoId) {
        _ccAppliedFor = currentVideoId;
        applyCaptions();
    }
};

function showFsControls(wrapper) {
    wrapper.classList.remove('hide-controls');
    clearTimeout(_fsTimer);
    _fsTimer = setTimeout(function hide() {
        if (isUserDragging) { _fsTimer = setTimeout(hide, 1000); return; }
        wrapper.classList.add('hide-controls');
    }, 5000);
}

document.addEventListener('DOMContentLoaded', function () {
    const wrapper = document.querySelector('.player-wrapper');
    const controls = document.querySelector('.controls-container');
    const oldBtn = document.getElementById('fullscreenBtn');
    if (!wrapper || !controls || !oldBtn) return;

    const getFs = () => document.fullscreenElement || document.webkitFullscreenElement;

    // nouveau bouton plein écran (remplace l'ancien : même look, nouvelle logique)
    const fsBtn = oldBtn.cloneNode(true);
    oldBtn.replaceWith(fsBtn);
    fsBtn.addEventListener('click', function () {
        if (getFs()) {
            const ex = document.exitFullscreen || document.webkitExitFullscreen;
            if (ex) ex.call(document);
        } else {
            const req = wrapper.requestFullscreen || wrapper.webkitRequestFullscreen;
            if (req) req.call(wrapper);
        }
    });

    function onFsChange() {
        if (getFs() === wrapper) {
            wrapper.appendChild(controls);       // les contrôles passent par-dessus la vidéo
            showFsControls(wrapper);
            try { screen.orientation.lock('landscape').catch(() => {}); } catch (e) {}
        } else {
            clearTimeout(_fsTimer);
            wrapper.classList.remove('hide-controls');
            if (controls.parentNode === wrapper) wrapper.after(controls);   // retour sous la vidéo
            try { screen.orientation.unlock(); } catch (e) {}
        }
    }
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);

    // toucher / bouger sur l'écran => les contrôles réapparaissent, puis disparaissent après 5 s
    ['pointerdown', 'pointermove', 'touchstart'].forEach(ev =>
        wrapper.addEventListener(ev, () => { if (getFs() === wrapper) showFsControls(wrapper); }, { passive: true }));

    // bouton captions (CC)
    const ccBtn = document.createElement('button');
    ccBtn.id = 'ccBtn';
    ccBtn.type = 'button';
    const paintCc = () => { ccBtn.textContent = _ccOn ? 'CC : ON' : 'CC : OFF'; };
    paintCc();
    ccBtn.addEventListener('click', () => {
        _ccOn = !_ccOn;
        localStorage.setItem('ccOn', _ccOn ? '1' : '0');
        paintCc();
        applyCaptions();
    });
    const box = document.querySelector('.buttons-box');
    if (box) box.insertBefore(ccBtn, fsBtn);
});


// =====================================================================
//  AJOUT : bouton "Skip pub" + contrôle du son (volume / mute)
// =====================================================================
// NB : YouTube ne permet PAS de sauter une pub par code. Le seul moyen est le
// bouton "Skip" de YouTube lui-même. Le security-overlay bloquait ce clic, donc
// pendant une pub on le rend transparent aux clics (pointer-events:none).
let _adTimer = null;
let _adManual = false;
let _adAuto = false;

const _mainDur = {};   // durée réelle (>= 90 s) déjà vue pour chaque vidéo du cours
let _durAdSince = 0;   // depuis quand la règle "durée courte" dit "pub"

function isAdPlaying() {
    if (!(playerReady && player && typeof player.getVideoData === 'function')) return false;
    try {
        const dur = (typeof player.getDuration === 'function') ? player.getDuration() : 0;
        // Durée >= 120 s : c'est forcément la vraie vidéo du cours, pas une pub -> trou fermé
        if (dur >= 120) { _mainDur[currentVideoId] = dur; _durAdSince = 0; return false; }
        // Règle 1 : l'id de la vidéo en lecture n'est pas celui du cours
        const d = player.getVideoData();
        if (d && d.video_id && currentVideoId && d.video_id !== currentVideoId) return true;
        // Règle 2 : durée courte alors que la vidéo du cours est longue
        if (dur > 0 && !_mainDur[currentVideoId]) {
            if (!_durAdSince) _durAdSince = Date.now();
            return (Date.now() - _durAdSince) < 60000;
        }
    } catch (e) {}
    return false;
}

let _adStart = 0;
const AD_SKIP_DELAY = 5; // YouTube affiche "Skip" après ~5 s (si la pub est skippable)

// Le security-overlay reste TOUJOURS actif (personne ne peut cliquer sur le titre /
// partager / ouvrir YouTube). Pendant une pub on perce seulement un petit trou en bas
// à droite, là où YouTube affiche son bouton "Skip".
const OVERLAY_FULL = 'none';
const OVERLAY_SKIP_HOLE = 'polygon(0 0, 100% 0, 100% 55%, 68% 55%, 68% 95%, 100% 95%, 100% 100%, 0 100%)';

function setAdMode(on) {
    const wrapper = document.querySelector('.player-wrapper');
    const overlay = document.querySelector('.security-overlay');
    if (overlay) {
        overlay.style.pointerEvents = '';
        overlay.style.clipPath = on ? OVERLAY_SKIP_HOLE : OVERLAY_FULL;
        overlay.style.webkitClipPath = overlay.style.clipPath;
    }
    if (wrapper) wrapper.classList.toggle('ad-mode', on);
}

function paintSkipBtn() {
    const skipBtn = document.getElementById('skipAdBtn');
    if (!skipBtn) return;
    if (_adAuto) {
        const left = Math.ceil(AD_SKIP_DELAY - (Date.now() - _adStart) / 1000);
        if (left > 0) {
            skipBtn.className = 'ad-wait';
            skipBtn.textContent = '⏳ Pub… ' + left + 's';
        } else {
            skipBtn.className = 'ad-ready';
            skipBtn.textContent = '⏭ Skip pub (clique "Skip" ➜ en bas à droite)';
        }
    } else {
        skipBtn.className = '';
        skipBtn.textContent = '⏭ Skip pub';
    }
}

let _adHits = 0;
let _adBlockUntil = 0;     // après un timeout, on ne ré-ouvre pas le trou pendant un moment
let _adVideoSeen = null;
const AD_MAX_MS = 45000;   // sécurité : le trou ne reste JAMAIS ouvert plus de 45 s d'affilée

function refreshAdMode() {
    if (_adVideoSeen !== currentVideoId) { _adVideoSeen = currentVideoId; _adBlockUntil = 0; }
    const was = _adAuto;
    const hit = isPlaying && Date.now() > _adBlockUntil && isAdPlaying();
    _adHits = hit ? _adHits + 1 : 0;
    _adAuto = _adHits >= 2;
    if (_adAuto && !was) _adStart = Date.now();
    if (_adAuto && Date.now() - _adStart > AD_MAX_MS) {   // timeout : on referme de force
        _adAuto = false; _adHits = 0; _adBlockUntil = Date.now() + 120000;
    }
    setAdMode(_adAuto || _adManual);
    paintSkipBtn();
}

// pendant la pub : ne pas enregistrer la progression de la pub comme progression du cours
const _prevUpdateUIProgress2 = updateUIProgress;
updateUIProgress = function (c, d, p) {
    if (_adAuto) return;
    _prevUpdateUIProgress2(c, d, p);
};

setInterval(refreshAdMode, 500);

function applyVolume() {
    if (!(playerReady && player && typeof player.setVolume === 'function')) return;
    try {
        const vol = parseInt(localStorage.getItem('playerVolume') || '100', 10);
        const muted = localStorage.getItem('playerMuted') === '1';
        player.setVolume(isNaN(vol) ? 100 : vol);
        if (muted) player.mute(); else player.unMute();
    } catch (e) {}
}

document.addEventListener('DOMContentLoaded', function () {
    const box = document.querySelector('.buttons-box');
    if (!box) return;

    // ----- Skip pub -----
    const skipBtn = document.createElement('button');
    skipBtn.id = 'skipAdBtn';
    skipBtn.type = 'button';
    skipBtn.textContent = '⏭ Skip pub';
    skipBtn.title = 'Si une pub passe : clique ici puis sur "Skip" de YouTube';
    skipBtn.addEventListener('click', () => {
        if (_adAuto && (Date.now() - _adStart) / 1000 < AD_SKIP_DELAY) return; // pas encore skippable
        _adManual = true;
        setAdMode(true);
        clearTimeout(_adTimer);
        // 20 s pour cliquer sur le bouton Skip de YouTube, puis on rebloque la vidéo
        _adTimer = setTimeout(() => { _adManual = false; refreshAdMode(); }, 20000);
    });
    box.appendChild(skipBtn);

    // ----- Son -----
    const vol = document.createElement('div');
    vol.className = 'volume-box';
    const muteBtn = document.createElement('button');
    muteBtn.id = 'muteBtn';
    muteBtn.type = 'button';
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.id = 'volumeBar';
    slider.min = 0; slider.max = 100; slider.step = 1;
    slider.value = localStorage.getItem('playerVolume') || '100';
    slider.setAttribute('aria-label', 'Volume');
    vol.appendChild(muteBtn);
    vol.appendChild(slider);
    box.appendChild(vol);

    const paint = () => {
        const muted = localStorage.getItem('playerMuted') === '1' || Number(slider.value) === 0;
        muteBtn.textContent = muted ? '🔇' : (Number(slider.value) < 50 ? '🔉' : '🔊');
        slider.style.setProperty('--vol', (muted ? 0 : slider.value) + '%');
    };
    paint();

    slider.addEventListener('input', () => {
        const v = Number(slider.value);
        localStorage.setItem('playerVolume', String(v));
        localStorage.setItem('playerMuted', v === 0 ? '1' : '0');
        applyVolume();
        paint();
    });
    muteBtn.addEventListener('click', () => {
        const muted = localStorage.getItem('playerMuted') === '1';
        if (muted && Number(slider.value) === 0) {
            slider.value = 50;
            localStorage.setItem('playerVolume', '50');
        }
        localStorage.setItem('playerMuted', muted ? '0' : '1');
        applyVolume();
        paint();
    });

    // appliquer le volume dès que le player est prêt, et à chaque nouvelle vidéo
    let tries = 0;
    const waitReady = setInterval(() => {
        if (playerReady) { applyVolume(); clearInterval(waitReady); }
        else if (++tries > 100) clearInterval(waitReady);
    }, 200);
    let lastApplied = null;
    setInterval(() => {
        if (playerReady && lastApplied !== currentVideoId) { lastApplied = currentVideoId; applyVolume(); }
    }, 800);
});
