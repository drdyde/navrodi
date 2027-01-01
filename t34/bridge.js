// Т-34 в браузере. Песни читаются прямо с компьютера и никуда не отправляются: это запрещено самой странице (см. Content-Security-Policy в index.html).
window.dok = (() => {
  const EXT = /\.(mp3|flac|m4a|aac|ogg|opus|wav)$/i, MZ = '../muzyka/';
  const own = (k, title, mp3, cov, dur) => ({ id: 'own-' + k, title, artist: 'Navrodi Music', album: '', dur, url: MZ + mp3, cov: MZ + cov });
  const GIFT = [own('parad', 'Ла-ла-ла парад', 'parad.mp3', 'parad-oblozhka.webp', 169), own('prazdnik', 'Праздничная новогодняя', 'prazdnichnaya.mp3', 'riviera-oblozhka.webp', 166), own('zima1', 'Зимнее настроение', 'riviera.mp3', 'riviera-oblozhka.webp', 111), own('zima2', 'Зимнее настроение 2', 'parizh.mp3', 'riviera-oblozhka.webp', 128), own('bit', 'Бит … его знает', 'bit.mp3', 'night-oblozhka.webp', 179)];
  const gift = new Map(GIFT.map(t => [t.id, t]));
  // --- память браузера: плейлисты, настройки, какие папки запомнены
  let db; const open = () => db ||= new Promise((ok, no) => { const r = indexedDB.open('t34', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const get = async (k, d) => { try { const s = (await open()).transaction('kv').objectStore('kv').get(k); return await new Promise((ok, no) => { s.onsuccess = () => ok(s.result ?? d); s.onerror = no; }); } catch { return d; } };
  const put = async (k, v) => { try { const t = (await open()).transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); await new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = no; }); return true; } catch { return false; } };
  let dirs = [], loose = new Map(), files = new Map(), cache = new Map(), onP = () => {};
  const granted = async h => (await h.queryPermission({ mode: 'read' })) === 'granted';
  const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s)))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
  async function walk(h, path, out) { for await (const [n, e] of h.entries()) { if (n.startsWith('.')) continue; if (e.kind === 'directory') try { await walk(e, path + '/' + n, out); } catch { } else if (EXT.test(n)) out.set(path + '/' + n, e); } }
  // старые русские mp3: теги в UTF-8 или cp1251 под видом латиницы
  const fix = s => { s = String(s || '').replace(/\0/g, '').trim(); const hi = (s.match(/[\x80-\xff]/g) || []).length, l = (s.match(/[A-Za-z\x80-\xff]/g) || []).length; if (!hi || /[^\x00-\xff]/.test(s) || !/[^\x00-\x7fæøåÆØÅ]/.test(s)) return s;
    const b = Uint8Array.from(s, c => c.charCodeAt(0)); try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { } return hi >= 3 && hi / l > .6 ? new TextDecoder('windows-1251').decode(b) : s; };
  const file = async x => x instanceof File ? x : await x.getFile();
  async function read(path, x) {
    const f = await file(x), key = path + '|' + f.size + '|' + f.lastModified, c = cache.get(key); if (c) return c;
    const t = { id: await sha(path), title: path.split('/').pop().replace(EXT, ''), artist: '', album: '', dur: 0, no: 0, dir: path.split('/').slice(0, -1).join('/') };
    try { const { common: m, format: q } = await MM.parseBlob(f, { skipCovers: true }); t.title = fix(m.title) || t.title; t.artist = fix(m.artist); t.album = fix(m.album); t.dur = q.duration || 0; t.no = m.track?.no || 0; } catch { }
    cache.set(key, t); return t;
  }
  async function scan() {
    const all = new Map(loose); let any = loose.size > 0;
    for (const h of dirs) if (await granted(h)) { any = true; try { await walk(h, h.name, all); } catch { } }
    if (!any) return null;
    const list = [...all], res = []; files = new Map(); let i = 0, last = 0;
    await Promise.all(Array.from({ length: 4 }, async () => { while (i < list.length) { const [p, x] = list[i++]; if (Date.now() - last > 200) { last = Date.now(); onP(i, list.length); } try { const t = await read(p, x); files.set(t.id, x); res.push(t); } catch { } } }));
    put('cache', [...cache].slice(-20000)); return { tracks: res };
  }
  // перетащили мышкой: браузер отдаёт файлы без вопросов, но только до закрытия страницы
  async function drop(dt) {
    const ents = [...dt.items].map(i => i.webkitGetAsEntry?.()).filter(Boolean), n = loose.size;
    const go = async (e, path) => { if (e.name.startsWith('.')) return; const p = path ? path + '/' + e.name : e.name;
      if (e.isFile) { if (EXT.test(e.name)) loose.set(p, await new Promise((ok, no) => e.file(ok, no))); return; }
      const r = e.createReader(); for (;;) { const b = await new Promise((ok, no) => r.readEntries(ok, no)); if (!b.length) break; for (const x of b) await go(x, p); } };
    for (const e of ents) try { await go(e, ''); } catch { } return loose.size - n;
  }
  let shownUrl, covUrl;
  return {
    web: true, canRemember: 'showDirectoryPicker' in window,
    init: async () => { const s = await get('state', {}); dirs = await get('dirs', []); cache = new Map(await get('cache', [])); return { tracks: [], gift: GIFT, state: s, dirs: [] }; },
    asleep: async () => { for (const h of dirs) if (!await granted(h)) return true; return false; },
    wake: async () => { let ok = false; for (const h of dirs) if (await granted(h) || await h.requestPermission({ mode: 'read' }) === 'granted') ok = true; return ok; },
    pick: async () => {
      if (!('showDirectoryPicker' in window)) return new Promise(ok => { const i = document.createElement('input'); i.type = 'file'; i.webkitdirectory = true; i.onchange = () => { for (const f of i.files) if (EXT.test(f.name)) loose.set(f.webkitRelativePath || f.name, f); ok(i.files.length ? 'x' : null); }; i.oncancel = () => ok(null); i.click(); });
      let h; try { h = await showDirectoryPicker({ id: 't34', startIn: 'music' }); } catch { return null; }
      for (const d of dirs) if (await d.isSameEntry(h)) return h.name; dirs.push(h); await put('dirs', dirs); navigator.storage?.persist?.(); return h.name;
    },
    forget: async () => { dirs = []; await put('dirs', dirs); }, remembered: () => dirs.length,
    scan, drop, onProgress: f => onP = f, save: s => put('state', JSON.parse(JSON.stringify(s))), load: async () => ({ cpu: 0, mem: 0 }), mic: async () => [], trash: async () => false,
    url: async id => { if (gift.has(id)) return gift.get(id).url; const x = files.get(id); if (!x) throw 0; const f = await file(x); if (shownUrl) URL.revokeObjectURL(shownUrl); return shownUrl = URL.createObjectURL(f); },
    cover: async id => { if (gift.has(id)) return gift.get(id).cov; const x = files.get(id); if (!x) return null; try { const p = (await MM.parseBlob(await file(x))).common.picture?.[0]; if (!p) return null; if (covUrl) URL.revokeObjectURL(covUrl); return covUrl = URL.createObjectURL(new Blob([p.data], { type: p.format })); } catch { return null; } },
    open: async u => { window.open(u, '_blank', 'noopener'); },
    link: async () => { const s = 'Т-34, простой музыкальный плеер. Без рекламы и слежки: https://navrodi.com/t34.html?utm_source=drug'; if (navigator.share && matchMedia('(pointer:coarse)').matches) return navigator.share({ text: s }); await navigator.clipboard.writeText(s); },
  };
})();
