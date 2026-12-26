// ☁️ Cuenta (Google) + sincronización del progreso entre dispositivos con Firebase (plan gratuito Spark).
// Se sincronizan: ejercicios resueltos, racha, favoritos, repaso y notas. Si algo falla, la app sigue funcionando sin conexión.
(function () {
  'use strict';
  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyDLJnlLcg22Gon3kNWV6gfcNIJ55EwR1lk',
    authDomain: 'gd22-progreso.firebaseapp.com',
    projectId: 'gd22-progreso',
    storageBucket: 'gd22-progreso.firebasestorage.app',
    messagingSenderId: '483701038485',
    appId: '1:483701038485:web:672a6f13b9913e535aaa9c',
  };
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  // clave de localStorage → cómo se mezcla cuando los dos dispositivos cambiaron algo
  const SYNC = {
    gdconsola_solved_v1: 'union',
    gdconsola_streak_v1: 'max',
    gdconsola_best_streak_v1: 'max',
    gdconsola_review_off_v1: 'lww',
    gdconsola_favorites_v1: 'favs',
    gdconsola_favorites_en_v1: 'favs',
    gdconsola_notes_v1: 'lww',
    gdconsola_scripts_v1: 'scripts',
  };
  const META_KEY = 'gdsync_meta_v1';
  const rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
  let suppress = false, auth = null, db = null, pushTimer = null, syncing = false, lastPull = 0;

  // ---- mezcla de un valor cuando ambos lados lo cambiaron ----
  function mergeValue(kind, a, b, ta, tb) {
    try {
      if (kind === 'union') return JSON.stringify([...new Set([...JSON.parse(a), ...JSON.parse(b)])]);
      if (kind === 'max') return String(Math.max(parseInt(a, 10) || 0, parseInt(b, 10) || 0));
      if (kind === 'scripts') {   // { ejercicio: { script: código } }: se unen los scripts; si el mismo script cambió en ambos, gana el más reciente
        const A = JSON.parse(a), B = JSON.parse(b), [newer, older] = ta >= tb ? [A, B] : [B, A], out = {};
        for (const c of new Set([...Object.keys(older), ...Object.keys(newer)])) out[c] = { ...(older[c] || {}), ...(newer[c] || {}) };
        return JSON.stringify(out);
      }
      if (kind === 'favs') {
        const la = JSON.parse(a), lb = JSON.parse(b), seen = new Set(la.map(f => f.key));
        return JSON.stringify([...la, ...lb.filter(f => !seen.has(f.key))]);
      }
    } catch (e) { /* si no se puede mezclar, gana el más reciente */ }
    return ta >= tb ? a : b;
  }
  window.__gdMergeValue = mergeValue;

  const loadMeta = () => { try { return JSON.parse(localStorage.getItem(META_KEY)) || { keyT: {}, lastSync: 0 }; } catch (e) { return { keyT: {}, lastSync: 0 }; } };
  const saveMeta = (m) => { try { rawSet.call(localStorage, META_KEY, JSON.stringify(m)); } catch (e) { /* sin almacenamiento */ } };

  // ---- detectar cambios locales en las claves sincronizadas ----
  function touched(key) {
    const m = loadMeta(); m.keyT[key] = Date.now(); saveMeta(m);
    if (auth && auth.currentUser) { clearTimeout(pushTimer); pushTimer = setTimeout(() => syncNow(false), 4000); }
  }
  Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === localStorage && !suppress && SYNC[k]) touched(k); };
  Storage.prototype.removeItem = function (k) { rawRemove.call(this, k); if (this === localStorage && !suppress && SYNC[k]) touched(k); };

  // ---- sincronizar ----
  async function syncNow(reloadIfChanged) {
    const user = auth && auth.currentUser;
    if (!user || syncing) return;
    syncing = true; setStatus(L('Sincronizando…', 'Syncing…'));
    try {
      const t0 = Date.now(), ref = db.collection('users').doc(user.uid);
      const snap = await ref.get();
      const remote = snap.exists ? (snap.data().keys || {}) : {};
      const meta = loadMeta(), first = meta.uid !== user.uid;
      const push = {}; let changedLocal = 0;
      for (const key of Object.keys(SYNC)) {
        const lv = localStorage.getItem(key), r = remote[key], lt = meta.keyT[key] || 0;
        const takeRemote = () => { suppress = true; try { rawSet.call(localStorage, key, r.v); } finally { suppress = false; } changedLocal++; };
        if (lv === null && !r) continue;
        if (!r) { push[key] = { v: lv, t: lt || t0 }; continue; }
        if (lv === null) { takeRemote(); continue; }
        if (lv === r.v) continue;
        const localChanged = first || lt > meta.lastSync, remoteChanged = first || r.t > meta.lastSync;
        if (localChanged && remoteChanged) {
          const merged = mergeValue(SYNC[key], lv, r.v, lt, r.t);
          if (merged !== lv) { suppress = true; try { rawSet.call(localStorage, key, merged); } finally { suppress = false; } changedLocal++; }
          if (merged !== r.v) push[key] = { v: merged, t: t0 };
        } else if (remoteChanged || (!localChanged && r.t > lt)) takeRemote();
        else push[key] = { v: lv, t: lt || t0 };
      }
      if (Object.keys(push).length) await ref.set({ keys: push, updated: t0 }, { merge: true });
      const m2 = loadMeta(), keyT = {};
      for (const k of Object.keys(m2.keyT)) if (m2.keyT[k] > t0) keyT[k] = m2.keyT[k];   // cambios hechos mientras sincronizaba
      saveMeta({ uid: user.uid, lastSync: t0, keyT });
      setStatus(L('✓ Sincronizado ', '✓ Synced ') + new Date(t0).toLocaleTimeString());
      if (changedLocal && reloadIfChanged) { location.reload(); return; }
      if (changedLocal) setStatus(L('Hay progreso nuevo de otro dispositivo: recarga la página para verlo.', 'New progress from another device: reload the page to see it.'));
    } catch (e) {
      setStatus(L('Sin conexión o error al sincronizar. Tu progreso sigue guardado aquí.', 'Offline or sync error. Your progress is still saved here.'));
    } finally { syncing = false; }
  }

  // ---- interfaz ----
  const $ = (id) => document.getElementById(id);
  const overlay = $('syncOverlay');
  function setStatus(t) { const el = $('syncStatus'); if (el) el.textContent = t; }
  function renderUi() {
    const u = auth && auth.currentUser;
    $('syncInfo').textContent = !auth ? L('No se pudo cargar el servicio (¿sin conexión?).', 'Could not load the service (offline?).')
      : u ? L(`Sesión iniciada: ${u.email}`, `Signed in: ${u.email}`)
        : L('Inicia sesión con Google para tener el mismo progreso en tu PC y en tu celular.', 'Sign in with Google to share the same progress on PC and phone.');
    $('syncSignInBtn').style.display = auth && !u ? '' : 'none';
    $('syncNowBtn').style.display = u ? '' : 'none';
    $('syncSignOutBtn').style.display = u ? '' : 'none';
  }
  function open() { if (typeof closeAllDropdowns === 'function') closeAllDropdowns(); renderUi(); overlay.classList.add('open'); }
  const close = () => overlay.classList.remove('open');
  $('syncBtn').addEventListener('click', open);
  $('syncCloseBtn').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  $('syncNowBtn').addEventListener('click', () => syncNow(true));
  $('syncSignOutBtn').addEventListener('click', () => auth.signOut());
  $('syncSignInBtn').addEventListener('click', async () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    try { await auth.signInWithPopup(provider); }
    catch (e) {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) auth.signInWithRedirect(provider);
      else if (!e || e.code !== 'auth/popup-closed-by-user') setStatus(L('No se pudo iniciar sesión: ', 'Sign-in failed: ') + (e && e.code || ''));
    }
  });

  // ---- cargar Firebase (si no hay red, la app sigue igual) ----
  function loadScript(src) { return new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); }); }
  (async function init() {
    try {
      await loadScript(SDK + 'firebase-app-compat.js');
      await Promise.all([loadScript(SDK + 'firebase-auth-compat.js'), loadScript(SDK + 'firebase-firestore-compat.js')]);
      firebase.initializeApp(FIREBASE_CONFIG);
      auth = firebase.auth(); db = firebase.firestore();
      auth.onAuthStateChanged((u) => { renderUi(); if (u) syncNow(true); else setStatus(''); });
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && auth.currentUser && Date.now() - lastPull > 30000) { lastPull = Date.now(); syncNow(true); }
      });
    } catch (e) { auth = null; renderUi(); }
  })();
})();
