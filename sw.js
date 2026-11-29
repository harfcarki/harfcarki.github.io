// İsim Zinciri: önce internetten yeni sürümü al, internet yoksa kayıtlı sürümü aç
const C = 'isim-zinciri-v204', WPC = 'iz-duvar-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './manifest.json', './logo2-192.png', './logo2-512.png', './logo2-maskable.png', './logo2-apple.png'].map(u => new Request(u, { cache:'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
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

// Bildirimler: davet, arkadaşlık isteği, geri bildirim (kilit ekranında ve bildirim panelinde görünür)
self.addEventListener('push', e => {
  let d = {};
  try { const j = e.data ? e.data.json() : {}; d = j.data || j; } catch(_){}
  if (!d.title) return;
  // Uygulama şu an ekranda açıksa (davet zaten uygulamanın içinde görünür) çift bildirim gösterme
  const isDm = dmOf(d);   // v203: mesaj bildirimi türünden, bağlantısından (?dm=) ya da etiketinden (dm-) tanınır
  const show = () => uiLang().then(ui => self.registration.showNotification(d.title, {
    body: d.body || '', icon: 'logo2-192.png', badge: 'logo2-192.png', tag: d.tag || d.type, renotify: true,
    requireInteraction: d.type === 'invite', vibrate: [200, 100, 200], data: { url: d.url || './', type: isDm ? 'dm' : (d.type || '') },
    // v202: mesaj bildiriminde "Cevapla" ve "Okundu olarak işaretle"
    actions: isDm ? [{ action:'reply', type:'text', title:DML[ui].reply, placeholder:DML[ui].ph }, { action:'read', title:DML[ui].read }]
      : d.a1 ? [{ action:'go', title:d.a1 }, { action:'no', title:d.a2 || '✕' }] : [] }));
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const vis = list.some(c => c.visibilityState === 'visible' && c.url.startsWith(self.registration.scope));
    if (vis && d.type !== 'test') return;
    return show();
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  if (e.action === 'no') return;
  const nd = e.notification.data || {};
  // v202: "Okundu olarak işaretle" — uygulamayı açmadan sohbeti okundu yapar (olmazsa sohbeti açar)
  if (e.action === 'read' && nd.type === 'dm'){ e.waitUntil(dmMarkRead(nd.url).then(ok => ok || openUrl(nd.url))); return; }
  // "Cevapla" — sohbet açılır, yazı satırı hazır olur
  if (e.action === 'reply' && nd.type === 'dm'){
    const txt = String(e.reply || '').trim();
    if (txt){ e.waitUntil(dmReply(nd.url, txt).then(ok => uiLang().then(ui => ok
      ? self.registration.showNotification(DML[ui].sent, { body:txt.slice(0, 120), icon:'logo2-192.png', badge:'logo2-192.png', tag:e.notification.tag || 'dm-sent', silent:true, data:{ url:nd.url, type:'dm' } })
      : openUrl(withYaz(nd.url))))); return; }
    e.waitUntil(openUrl(withYaz(nd.url))); return; }
  e.waitUntil(openUrl(nd.url)); });
function withYaz(u){ try { const x = new URL(u || './', self.registration.scope); if (x.searchParams.get('dm')) x.searchParams.set('yaz', '1'); return x.href; } catch(_){ return u || './'; } }
function openUrl(u){
  const url = new URL(u || './', self.registration.scope).href;
  return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list){ if (c.url.startsWith(self.registration.scope)){ c.postMessage({ iz:'nav', url }); return c.focus().catch(() => self.clients.openWindow(url)); } }
    return self.clients.openWindow(url);
  });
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
  if (m.iz === 'testdm') e.waitUntil(uiLang().then(ui => dmNote(ui, m.title || '💬 Deneme', m.body || '', m.url || './?dm=test')));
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
    const me = await authUser(); if (!me || !me.uid) return false;
    const tok = await idToken(me); if (!tok) return false;
    text = text.slice(0, 500); const at = Date.now(), pid = [me.uid, peer].sort().join('_'), H = { 'Content-Type':'application/json', Authorization:'Bearer ' + tok };
    const base = `https://firestore.googleapis.com/v1/projects/${FB_PID}/databases/(default)/documents/dms/${pid}`;
    const r1 = await fetch(base + '/msgs', { method:'POST', headers:H, body:JSON.stringify({ fields:{ from:{ stringValue:me.uid }, text:{ stringValue:text }, at:{ integerValue:String(at) } } }) });
    if (!r1.ok) return false;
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
async function dmMarkRead(u){
  try {
    const peer = new URL(u || './', self.registration.scope).searchParams.get('dm'); if (!peer) return false;
    const me = await authUser(); if (!me || !me.uid) return false;
    const tok = await idToken(me); if (!tok) return false;
    const pid = [me.uid, peer].sort().join('_'), fp = 'read.`' + me.uid + '`';
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${FB_PID}/databases/(default)/documents/dms/${pid}?updateMask.fieldPaths=${encodeURIComponent(fp)}&currentDocument.exists=true`, {
      method:'PATCH', headers:{ 'Content-Type':'application/json', Authorization:'Bearer ' + tok },
      body: JSON.stringify({ fields:{ read:{ mapValue:{ fields:{ [me.uid]:{ integerValue:String(Date.now()) } } } } } }) });
    return r.ok;
  } catch(_){ return false; }
}
