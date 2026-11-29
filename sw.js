// İsim Zinciri: önce internetten yeni sürümü al, internet yoksa kayıtlı sürümü aç
const C = 'isim-zinciri-v216', WPC = 'iz-duvar-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './manifest.json', './logo2-192.png', './logo2-512.png', './logo2-maskable.png', './logo2-apple.png'].map(u => new Request(u, { cache:'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim().then(() => slog('🔄 bildirim kodu ' + C + ' etkin'))));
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
  const fresh = e.request.mode === 'navigate' || /\/(index\.html)?$|\.(js|json)$/.test(u.pathname) ? fetch(u.href, { cache:'no-cache', credentials:'same-origin' }) : fetch(e.request);
  e.respondWith(fresh.then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});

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
    await showSafe(d.title, { body: d.body || '', icon: 'logo2-192.png', badge: 'logo2-192.png', tag: d.tag || d.type, renotify: true,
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
        if (ok){ const ui = await uiLang(); try { await self.registration.showNotification(DML[ui].sent, { body:txt.slice(0, 120), icon:'logo2-192.png', badge:'logo2-192.png', tag:e.notification.tag || 'dm-sent', silent:true, data:{ url:nd.url, type:'dm' } }); } catch(_){} return; } }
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
  return self.registration.showNotification(title, { body, icon:'logo2-192.png', badge:'logo2-192.png', tag:'dm-test', renotify:true, vibrate:[200, 100, 200],
    data:{ url, type:'dm' }, actions:[{ action:'reply', type:'text', title:DML[ui].reply, placeholder:DML[ui].ph }, { action:'read', title:DML[ui].read }] });
}
/* v203: Ayarlar'daki teşhis — bildirim kodunun sürümü ve deneme mesaj bildirimi */
self.addEventListener('message', e => {
  const m = e.data || {};
  if (m.iz === 'swv' && e.source) e.source.postMessage({ iz:'swv', v:C, max:(self.Notification && Notification.maxActions) || 0 });
  if (m.iz === 'testdm') e.waitUntil(slog('🧪 deneme bildirimi istendi').then(uiLang).then(ui => showSafe(m.title || '💬 Deneme', { body:m.body || '', icon:'logo2-192.png', badge:'logo2-192.png', tag:'dm-test', renotify:true, vibrate:[200, 100, 200], data:{ url:m.url || './', type:'dm' } }, true, ui)));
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
