/* v223: durum çubuğundaki küçük beyaz simge (Chrome logosu yerine oyunun çarkı) */
const BADGE = 'data:image/png;base64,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';
// İsim Zinciri: önce internetten yeni sürümü al, internet yoksa kayıtlı sürümü aç
const C = 'isim-zinciri-v227', WPC = 'iz-duvar-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './manifest.json', './logo2-192.png', './logo2-512.png', './logo2-maskable.png', './logo2-apple.png'].map(u => new Request(u, { cache:'reload' }))))); });
// Eski sürümlerin kayıtlı dosyaları silinir
const dropOld = () => caches.keys().then(ks => Promise.all(ks.filter(k => /^isim-zinciri-v\d+$/.test(k) && k !== C).map(k => caches.delete(k)))).catch(() => {});
self.addEventListener('activate', e => e.waitUntil(dropOld().then(() => self.clients.claim()).then(() => slog('🔄 bildirim kodu ' + C + ' etkin'))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // Duvar kağıdı fotoğrafları: bir kez indir, sonra telefondan aç (internetsiz de görünür)
  if (u.hostname === 'images.unsplash.com'){
    e.respondWith(caches.open(WPC).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  // Tarayıcının 10 dakikalık önbelleğini atla: her açılışta sunucudaki en yeni sürüm gelsin (değişmediyse sunucu hızlıca "aynı" der)
  const isApp = /\/(index\.html)?$|\.(js|json)$/.test(u.pathname);
  if (isApp && !/\/sw\.js$/.test(u.pathname)){ e.respondWith(appFetch(e.request, u)); return; }
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});

/* v226: Güncelleme ayarı — otomatik açıksa (ve Wi-Fi şartı uyuyorsa) her açılışta en yeni sürüm gelir;
   kapalıysa telefondaki sürüm açılır, yeni sürüm ancak Ayarlar → "İndir ve kur" ile gelir. */
const APPC = 'iz-app', CORE = ['./', './index.html', './manifest.json'];
async function updCfg(){ try { const c = await caches.open('iz-meta'), r = await c.match('./__upd'); if (r) return Object.assign({ auto:true, net:'all' }, await r.json()); } catch(_){} return { auto:true, net:'all' }; }
function onWifi(){ const t = self.navigator && self.navigator.connection && self.navigator.connection.type; return !t || t === 'wifi' || t === 'ethernet' || t === 'unknown' || t === 'none'; }
// Yalnız oyunun kendisi './index.html' adıyla saklanır; indir.html ve gizlilik.html oyunun yerine geçmesin
const keyOf = (req, u) => /\/(index\.html)?$/.test(u.pathname) ? './index.html' : req;
async function appFetch(req, u){
  if (u.searchParams.has('updchk')) return fetch(u.href, { cache:'no-store', credentials:'same-origin' });
  const cfg = await updCfg(), net = cfg.auto && (cfg.net === 'all' || onWifi()), app = await caches.open(APPC), k = keyOf(req, u);
  if (!net){ const hit = await app.match(k, { ignoreSearch:true }); if (hit) return hit; }
  try { const r = await fetch(u.href, { cache:'no-cache', credentials:'same-origin' }); if (r.ok){ const c1 = r.clone(), c2 = r.clone(); app.put(k, c1); caches.open(C).then(c => c.put(req, c2)); return r; }
    if (r.status < 500) return r;
    return (await app.match(k, { ignoreSearch:true })) || (k === './index.html' && await caches.match(k)) || r; }   // sunucu hata verirse telefondaki sağlam kopya açılır
  catch(_){ return (await app.match(k, { ignoreSearch:true })) || (await caches.match(req)) || caches.match('./index.html'); }
}
async function updApply(){ const app = await caches.open(APPC);
  for (const f of CORE){ const r = await fetch(f, { cache:'reload', credentials:'same-origin' }); if (!r.ok) throw new Error(f + ' ' + r.status); await app.put(f === './' ? './index.html' : f, r); }
  slog('⬇️ yeni sürüm elle kuruldu'); }

// Bildirimler: davet, arkadaşlık isteği, mesaj… (kilit ekranında ve bildirim panelinde görünür)
/* v205: bildirim günlüğü — her adım telefonda kaydedilir, Ayarlar → "Bildirim günlüğü"nde görünür */
let LOGQ = Promise.resolve();
function slog(m){
  const z = n => String(n).padStart(2, '0'), d = new Date(), line = `${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())} ${m}`;
  LOGQ = LOGQ.then(() => caches.open('iz-meta').then(c => c.match('./__log').then(r => r ? r.text() : '').then(t => c.put('./__log', new Response((t ? t.split('\n') : []).concat(line).slice(-60).join('\n')))))).catch(() => {});
  return LOGQ;
}
/* Bildirimi her durumda göster: yazı kutulu düğme olmazsa normal düğmeyle, o da olmazsa düğmesiz */
async function showSafe(title, o, isDm, ui){
  const tries = isDm ? [
    [{ action:'reply', type:'text', title:DML[ui].reply, placeholder:DML[ui].ph }, { action:'read', title:DML[ui].read }],
    [{ action:'reply', title:DML[ui].reply }, { action:'read', title:DML[ui].read }], [] ] : [o.actions || [], []];
  for (let i = 0; i < tries.length; i++){
    try { await self.registration.showNotification(title, { ...o, actions:tries[i] }); await slog('✅ gösterildi' + (isDm ? ' (düğme: ' + ['yazı kutulu', 'normal', 'yok'][i] + ')' : '')); return; }
    catch(err){ await slog('⚠️ gösterilemedi (' + i + '): ' + (err && err.message || err)); }
  }
}
self.addEventListener('push', e => {
  let d = {}, raw = '';
  try { raw = e.data ? e.data.text() : ''; const j = raw ? JSON.parse(raw) : {}; d = j.data || j.notification || j; } catch(_){}
  const isDm = dmOf(d);
  e.waitUntil((async () => {
    await slog('📩 bildirim geldi: ' + (isDm ? 'mesaj' : (d.type || '?')) + (d.title ? '' : ' — başlık yok: ' + raw.slice(0, 80)));
    if (!d.title) return;
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    // Uygulama şu an ekranda açıksa çift bildirim gösterme
    const vis = list.some(c => c.visibilityState === 'visible' && c.url.startsWith(self.registration.scope));
    if (vis && d.type !== 'test'){ await slog('ℹ️ uygulama ekranda açık, bildirim gösterilmedi'); return; }
    const ui = await uiLang();
    const dl = isDm ? dmDelivered(d.url) : null;   // v210: mesaj telefona ulaştı → gönderen ✓✓ görür
    await showSafe(d.title, { body: d.body || '', icon: 'logo2-192.png', badge: BADGE, tag: d.tag || d.type, renotify: true,
      requireInteraction: d.type === 'invite', vibrate: [200, 100, 200], data: { url: d.url || './', type: isDm ? 'dm' : (d.type || '') },
      actions: d.a1 ? [{ action:'go', title:d.a1 }, { action:'no', title:d.a2 || '✕' }] : [] }, isDm, ui);
    if (dl) await slog((await dl) ? '✅ ulaştı bilgisi yazıldı' : '⚠️ ulaştı bilgisi yazılamadı');
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const nd = e.notification.data || {}, txt = String(e.reply || '').trim();
  e.waitUntil((async () => {
    await slog('👆 dokunuldu: ' + (e.action || 'bildirim') + (e.action === 'reply' ? ' · yazı: ' + (txt ? txt.length + ' harf' : 'yok') : ''));
    if (e.action === 'no') return;
    // "Okundu olarak işaretle" — uygulamayı açmadan sohbeti okundu yapar (olmazsa sohbeti açar)
    if (e.action === 'read' && nd.type === 'dm'){ const ok = await dmMarkRead(nd.url); await slog(ok ? '✅ okundu yapıldı' : '⚠️ okundu yapılamadı, uygulama açılıyor'); if (!ok) await openUrl(nd.url); return; }
    if (e.action === 'reply' && nd.type === 'dm'){
      // Bildirimin içinden yazıldıysa uygulamayı açmadan gönder
      if (txt){ const ok = await dmReply(nd.url, txt); await slog(ok ? '✅ cevap gönderildi' : '⚠️ cevap gönderilemedi, uygulama açılıyor');
        if (ok){ const ui = await uiLang(); try { await self.registration.showNotification(DML[ui].sent, { body:txt.slice(0, 120), icon:'logo2-192.png', badge:BADGE, tag:e.notification.tag || 'dm-sent', silent:true, data:{ url:nd.url, type:'dm' } }); } catch(_){} return; } }
      // Yazı kutusu yoksa: sohbet açılır, yazı satırı hazır olur
      await openUrl(withYaz(nd.url)); return; }
    await openUrl(nd.url);
  })());
});
function withYaz(u){ try { const x = new URL(u || './', self.registration.scope); if (x.searchParams.get('dm')) x.searchParams.set('yaz', '1'); return x.href; } catch(_){ return u || './'; } }
async function openUrl(u){
  const url = new URL(u || './', self.registration.scope).href;
  try {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const c = list.find(x => x.url.startsWith(self.registration.scope));
    if (c){
      try { const f = await c.focus(); (f || c).postMessage({ iz:'nav', url }); await slog('✅ açık uygulamaya geçildi'); return; }
      catch(err){ await slog('⚠️ açık pencereye geçilemedi: ' + (err && err.message || err)); }
    }
    const w = await self.clients.openWindow(url);
    await slog(w ? '✅ uygulama açıldı' : '⚠️ uygulama açılamadı (telefon izin vermedi)');
  } catch(err){ await slog('⚠️ açma hatası: ' + (err && err.message || err)); }
}
/* ---- v202: bildirimden "okundu" işaretleme (uygulama kapalıyken) ----
   Uygulamanın telefonda sakladığı giriş bilgisi kullanılır; gizli anahtar yoktur (Firebase web anahtarı herkese açıktır). */
function dmOf(d){ return d.type === 'dm' || /[?&]dm=/.test(String(d.url || '')) || /^dm-/.test(String(d.tag || '')); }
function dmNote(ui, title, body, url){
  return self.registration.showNotification(title, { body, icon:'logo2-192.png', badge:BADGE, tag:'dm-test', renotify:true, vibrate:[200, 100, 200],
    data:{ url, type:'dm' }, actions:[{ action:'reply', type:'text', title:DML[ui].reply, placeholder:DML[ui].ph }, { action:'read', title:DML[ui].read }] });
}
/* v203: Ayarlar'daki teşhis — bildirim kodunun sürümü ve deneme mesaj bildirimi */
self.addEventListener('message', e => {
  const m0 = e.data || {}; if (m0.iz === 'upd-apply'){ e.waitUntil(updApply().then(() => e.source && e.source.postMessage({ iz:'upd-done' })).catch(er => e.source && e.source.postMessage({ iz:'upd-fail', m:String(er && er.message || er) }))); return; }
  const m = e.data || {};
  if (m.iz === 'swv' && e.source) e.source.postMessage({ iz:'swv', v:C, max:(self.Notification && Notification.maxActions) || 0 });
  if (m.iz === 'testdm') e.waitUntil(slog('🧪 deneme bildirimi istendi').then(uiLang).then(ui => showSafe(m.title || '💬 Deneme', { body:m.body || '', icon:'logo2-192.png', badge:BADGE, tag:'dm-test', renotify:true, vibrate:[200, 100, 200], data:{ url:m.url || './', type:'dm' } }, true, ui)));
});
const FB_KEY = 'AIzaSyCT9rG7VHOzsX5u5zzTRNEGNXjRjMtyMfM', FB_PID = 'isim-zinciri-aeb8d';
const DML = { tr:{ reply:'Cevapla', read:'Okundu olarak işaretle', ph:'Mesaj yaz…', sent:'✓ Gönderildi', fail:'Gönderilemedi, uygulamada dene' }, az:{ reply:'Cavab ver', read:'Oxundu kimi qeyd et', ph:'Mesaj yaz…', sent:'✓ Göndərildi', fail:'Göndərilmədi, tətbiqdə yoxla' } };
function uiLang(){ return caches.open('iz-meta').then(c => c.match('./__ui')).then(r => r ? r.text() : 'tr').then(v => v === 'az' ? 'az' : 'tr').catch(() => 'tr'); }
function authUser(){
  return new Promise(res => {
    let rq; try { rq = indexedDB.open('firebaseLocalStorageDb'); } catch(_){ return res(null); }
    rq.onerror = () => res(null);
    rq.onsuccess = () => { try { const db = rq.result, g = db.transaction('firebaseLocalStorage', 'readonly').objectStore('firebaseLocalStorage').get('firebase:authUser:' + FB_KEY + ':[DEFAULT]');
      g.onsuccess = () => res((g.result && g.result.value) || null); g.onerror = () => res(null); } catch(_){ res(null); } };
  });
}
async function idToken(u){
  const st = u && u.stsTokenManager; if (!st) return null;
  if (st.accessToken && st.expirationTime && st.expirationTime - Date.now() > 60000) return st.accessToken;
  if (!st.refreshToken) return null;
  const r = await fetch('https://securetoken.googleapis.com/v1/token?key=' + FB_KEY, { method:'POST', headers:{ 'Content-Type':'application/x-www-form-urlencoded' },
    body:'grant_type=refresh_token&refresh_token=' + encodeURIComponent(st.refreshToken) });
  if (!r.ok) return null; const j = await r.json(); return j.id_token || null;
}
/* v204: bildirimden yazılan cevabı uygulamayı açmadan gönder (uygulamanın kendi gönderdiği gibi) */
async function dmReply(u, text){
  try {
    const peer = new URL(u || './', self.registration.scope).searchParams.get('dm'); if (!peer || peer === 'test') return false;
    const me = await authUser(); if (!me || !me.uid){ await slog('⚠️ giriş bilgisi bulunamadı'); return false; }
    const tok = await idToken(me); if (!tok){ await slog('⚠️ giriş anahtarı yenilenemedi'); return false; }
    text = text.slice(0, 500); const at = Date.now(), pid = [me.uid, peer].sort().join('_'), H = { 'Content-Type':'application/json', Authorization:'Bearer ' + tok };
    const base = `https://firestore.googleapis.com/v1/projects/${FB_PID}/databases/(default)/documents/dms/${pid}`;
    const r1 = await fetch(base + '/msgs', { method:'POST', headers:H, body:JSON.stringify({ fields:{ from:{ stringValue:me.uid }, text:{ stringValue:text }, at:{ integerValue:String(at) } } }) });
    if (!r1.ok){ await slog('⚠️ mesaj yazılamadı: HTTP ' + r1.status); return false; }
    const mid = ((await r1.json()).name || '').split('/').pop();
    const fp = ['last', 'read.`' + me.uid + '`'].map(f => 'updateMask.fieldPaths=' + encodeURIComponent(f)).join('&');
    await fetch(base + '?' + fp + '&currentDocument.exists=true', { method:'PATCH', headers:H, body:JSON.stringify({ fields:{
      last:{ mapValue:{ fields:{ t:{ stringValue:text.slice(0, 80) }, from:{ stringValue:me.uid }, at:{ integerValue:String(at) } } } },
      read:{ mapValue:{ fields:{ [me.uid]:{ integerValue:String(at) } } } } } }) }).catch(() => {});
    const pu = await caches.open('iz-meta').then(c => c.match('./__push')).then(r => r ? r.text() : '').catch(() => '');
    if (pu && mid) await fetch(pu, { method:'POST', headers:H, body:JSON.stringify({ kind:'dm', path:'dms/' + pid + '/msgs/' + mid }) }).catch(() => {});
    return true;
  } catch(_){ return false; }
}
/* v210: "ulaştı" (✓✓) ve "okundu" bilgisi en az son mesajın zamanı olarak yazılır (telefon saatleri farklı olsa da şaşmaz) */
async function dmStamp(u, fields){
  try {
    const peer = new URL(u || './', self.registration.scope).searchParams.get('dm'); if (!peer || peer === 'test') return false;
    const me = await authUser(); if (!me || !me.uid) return false;
    const tok = await idToken(me); if (!tok) return false;
    const pid = [me.uid, peer].sort().join('_'), H = { 'Content-Type':'application/json', Authorization:'Bearer ' + tok };
    const base = `https://firestore.googleapis.com/v1/projects/${FB_PID}/databases/(default)/documents/dms/${pid}`;
    let lastAt = 0; try { const g = await fetch(base, { headers:H }); if (g.ok){ const j = await g.json(); const la = j.fields && j.fields.last && j.fields.last.mapValue.fields.at; lastAt = Number(la && (la.integerValue || la.doubleValue) || 0); } } catch(_){}
    const v = String(Math.max(Date.now(), lastAt));
    const fp = fields.map(f => 'updateMask.fieldPaths=' + encodeURIComponent(f + '.`' + me.uid + '`')).join('&');
    const body = { fields:{} }; fields.forEach(f => body.fields[f] = { mapValue:{ fields:{ [me.uid]:{ integerValue:v } } } });
    const r = await fetch(base + '?' + fp + '&currentDocument.exists=true', { method:'PATCH', headers:H, body:JSON.stringify(body) });
    if (!r.ok) await slog('⚠️ ' + fields.join('+') + ' yazılamadı: HTTP ' + r.status);
    return r.ok;
  } catch(_){ return false; }
}
const dmDelivered = u => dmStamp(u, ['dlv']);
async function dmMarkRead(u){ return dmStamp(u, ['read', 'dlv']); }
async function dmMarkReadOld(u){
  try {
    const peer = new URL(u || './', self.registration.scope).searchParams.get('dm'); if (!peer) return false;
    const me = await authUser(); if (!me || !me.uid) return false;
    const tok = await idToken(me); if (!tok) return false;
    const pid = [me.uid, peer].sort().join('_'), fp = 'read.`' + me.uid + '`';
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${FB_PID}/databases/(default)/documents/dms/${pid}?updateMask.fieldPaths=${encodeURIComponent(fp)}&currentDocument.exists=true`, {
      method:'PATCH', headers:{ 'Content-Type':'application/json', Authorization:'Bearer ' + tok },
      body: JSON.stringify({ fields:{ read:{ mapValue:{ fields:{ [me.uid]:{ integerValue:String(Date.now()) } } } } } }) });
    if (!r.ok) await slog('⚠️ okundu yazılamadı: HTTP ' + r.status);
    return r.ok;
  } catch(_){ return false; }
}
