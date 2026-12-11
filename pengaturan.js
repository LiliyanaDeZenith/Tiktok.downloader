'use strict';
/* SaveTok: Pengaturan berbentuk daftar (bukan kartu), form akun polos, auto download, artefak, kode API.
   Dipasang lewat <script src="pengaturan.js"></script> di bawah script.js. Splash 5 detik ada di index.html. */
(() => {
  if (window.__skSet || typeof S === 'undefined' || typeof D === 'undefined') return;
  window.__skSet = 1;

  /* ---- bisa diganti ---- */
  const DEV = '@liliyana.chan';
  const API_EP = 'https://www.tikwm.com/api/?hd=1&url=';
  const BANNER2 = { src: 'https://videotour1.com/videos/1791884903568-c7254efa-ff1e-47d1-b8bc-fc07d85edf2f.mp4', href: '' }; // banner web ke-2 (gambar atau mp4)

  /* ---- teks (id + en; bahasa lain otomatis pakai English seperti teks lain di web ini) ---- */
  [
    ['title', 'Pengaturan', 'Settings'], ['menu', 'Menu', 'Menu'], ['aboutg', 'Tentang', 'About'],
    ['luxe_s', 'Cari preset Alight Motion', 'Find Alight Motion presets'], ['lang', 'Bahasa', 'Language'],
    ['dark', 'Dark / Light', 'Dark / Light'], ['dark_s', 'Ganti tema tampilan', 'Switch the theme'],
    ['batch_s', 'Download banyak link sekaligus', 'Download many links at once'],
    ['api', 'API Keys Downloader', 'Downloader API keys'], ['api_s', 'Kode API, tinggal salin', 'API code, ready to copy'],
    ['auto', 'Auto download', 'Auto download'], ['auto_s', 'Link jadi, langsung kesimpen', 'Saves as soon as the link is ready'],
    ['hist', 'History', 'History'], ['sp', 'Sponsor', 'Sponsors'], ['how', 'Cara Gunakan', 'How to use'],
    ['art', 'Artefak', 'Artifacts'], ['art_s', 'Video dari history kamu', 'Videos from your history'],
    ['dev', 'Akun TikTok developer', 'Developer TikTok account'], ['out', 'Keluar', 'Log out'], ['in', 'Masuk / Daftar', 'Log in / Sign up'],
    ['login', 'Masuk', 'Log in'], ['reg', 'Daftar', 'Sign up'], ['pw2', 'Ulangi password', 'Repeat password'],
    ['mis', 'Password-nya nggak sama.', 'Passwords don’t match.'], ['bye', 'Udah keluar. Sampai ketemu lagi!', 'Logged out. See you!'],
    ['copy', 'Salin', 'Copy'], ['copied', 'Udah disalin ✓', 'Copied ✓'],
    ['note', 'Tanpa API key. Batas gratis: 1 request per detik.', 'No API key needed. Free limit: 1 request per second.'],
    ['ep', 'Endpoint', 'Endpoint'], ['noart', 'Belum ada video. Download dulu, nanti muncul di sini.', 'No videos yet. Download one and it shows up here.'],
    ['tap', 'Ketuk video untuk memutar', 'Tap a video to play it'], ['wait', 'Tungguin sebentar ya…', 'Hang on a sec…'],
    ['back', 'Kembali', 'Back'], ['close', 'Tutup', 'Close']
  ].forEach(([k, id, en]) => { D.id['sk_' + k] = id; D.en['sk_' + k] = en; });
  const T = (k) => t('sk_' + k);

  /* ---- tampilan ---- */
  const IC = {
    luxe: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    lang: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    dark: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    batch: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    api: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>', auto: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
    hist: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    sp: '<path d="M12 2l3.1 6.3 6.9 1-5 4.8 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.8 6.9-1z"/>',
    how: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    art: '<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 12h20"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    go: '<path d="M9 18l6-6-6-6"/>', back: '<path d="M15 18l-6-6 6-6"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', chk: '<path d="M20 6L9 17l-5-5"/>'
  };
  const svg = (n, c = '') => `<svg class="sk-i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
  const sty = document.createElement('style');
  sty.textContent = `
.sk-st{inset:0;width:100%;max-width:none;height:100%;max-height:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:var(--bg);color:var(--tx)}
.sk-st[open]{display:flex;flex-direction:column}
.sk-top{display:flex;align-items:center;gap:6px;padding:calc(10px + env(safe-area-inset-top,0px)) 8px 10px;border-bottom:1px solid var(--bd)}
.sk-h{flex:1;text-align:center;font-size:17px}
.sk-ib{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer}
.sk-ib:focus-visible,.sk-row:focus-visible,.sk-btn:focus-visible,.sk-hi:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.sk-body{flex:1;overflow:auto;width:100%;max-width:560px;margin:0 auto;padding:0 16px calc(24px + env(safe-area-inset-bottom,0px))}
.sk-g{margin:22px 0 4px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut)}
.sk-row{display:flex;align-items:center;gap:14px;width:100%;padding:14px 0;border:0;border-bottom:1px solid var(--bd);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.sk-i{width:22px;height:22px;flex:none;color:var(--mut)}.sk-i.ok{color:var(--ac)}
.sk-t{flex:1;min-width:0}.sk-t b{display:block;font-weight:600}.sk-t small{display:block;margin-top:2px}
.sk-v{color:var(--mut);font-size:14px}
.sk-sw{position:relative;flex:none;width:44px;height:26px;border-radius:99px;background:var(--bd);transition:background .2s}
.sk-sw:after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .2s}
.sk-sw.on{background:var(--ac)}.sk-sw.on:after{transform:translateX(18px)}
.sk-ban{aspect-ratio:16/9;overflow:hidden;margin:18px 0 0;border-radius:12px;background:#000}
.sk-ban video,.sk-ban img{display:block;width:100%;height:100%;object-fit:cover}
.sk-code{margin:6px 0 0;padding:12px 0;overflow:auto;border-bottom:1px solid var(--bd);font:13px/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-all}
.sk-lnk{padding:8px 0;border:0;background:none;color:var(--ac);font:inherit;font-weight:600;cursor:pointer}
.sk-tabs{display:flex;gap:22px;margin:18px 0 6px}
.sk-tabs button{padding:8px 0;border:0;border-bottom:2px solid transparent;background:none;color:var(--mut);font:inherit;font-weight:600;cursor:pointer}
.sk-tabs .on{color:var(--tx);border-bottom-color:var(--ac)}
.sk-st input{width:100%;margin:0;padding:14px 0;border:0;border-bottom:1px solid var(--bd);border-radius:0;background:transparent;color:var(--tx);font:inherit}
.sk-st input:focus{outline:0;border-bottom-color:var(--ac)}
.sk-err{min-height:22px;margin:10px 0 0;color:var(--ac);font-size:14px}
.sk-btn{width:100%;margin-top:10px;padding:14px;border:0;border-radius:12px;background:var(--ac);color:#fff;font:inherit;font-weight:700;cursor:pointer}
.sk-hi{display:flex;align-items:center;gap:12px;width:100%;padding:10px 0;border:0;border-bottom:1px solid var(--bd);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.sk-hi img{flex:none;width:40px;height:52px;object-fit:cover;border-radius:6px;background:var(--bd)}
.sk-hi span{overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.sk-art{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:12px}
.sk-tile{position:relative;aspect-ratio:9/14;overflow:hidden;padding:0;border:0;border-radius:10px;background:#000;color:#fff;cursor:pointer}
.sk-tile img,.sk-tile video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sk-tile i{position:absolute;left:8px;right:8px;bottom:8px;font-style:normal;font-size:12px;text-align:left;text-shadow:0 1px 3px #000}
@media (prefers-reduced-motion:reduce){.sk-sw,.sk-sw:after{transition:none}}`;
  document.head.append(sty);

  const dlg = document.createElement('dialog');
  dlg.className = 'sk-st'; dlg.id = 'sk-st';
  document.body.append(dlg);
  dlg.addEventListener('close', () => { dlg.innerHTML = ''; });

  let page = 'main', am = 'in', CODES = [];
  const logged = () => S.g('cur', null);
  const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const row = (a, ic, label, sub, end, attrs) =>
    `<button type="button" class="sk-row" data-a="${a}"${attrs || ''}>${svg(ic)}<span class="sk-t"><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>${end === undefined ? svg('go') : end}</button>`;
  const sw = (on) => `<span class="sk-sw${on ? ' on' : ''}"></span>`;
  const banner = () => {
    if (!BANNER2.src) return '';
    const m = /\.(mp4|webm)(\?|#|$)/i.test(BANNER2.src)
      ? `<video src="${esc(BANNER2.src)}#t=0.001" muted loop autoplay playsinline preload="auto"></video>`
      : `<img src="${esc(BANNER2.src)}" alt="" loading="lazy">`;
    return `<div class="sk-ban">${BANNER2.href ? `<a href="${esc(BANNER2.href)}" target="_blank" rel="noopener">${m}</a>` : m}</div>`;
  };
  const empty = (m) => `<p class="mut" style="margin:20px 0 0">${esc(m)}</p>`;

  const PAGES = {
    main() {
      const A = !!S.g('auto', false), dk = isDark();
      return `<div class="sk-g">${esc(T('menu'))}</div>`
        + row('luxe', 'luxe', 'Luxe', T('luxe_s'))
        + row('lang', 'lang', T('lang'), '', `<span class="sk-v">${esc(LN[L] || L)}</span>${svg('go')}`)
        + row('dark', 'dark', T('dark'), T('dark_s'), sw(dk), ` role="switch" aria-checked="${dk}"`)
        + row('batch', 'batch', t('bat'), T('batch_s'))
        + row('api', 'api', T('api'), T('api_s'))
        + row('auto', 'auto', T('auto'), T('auto_s'), sw(A), ` role="switch" aria-checked="${A}"`)
        + row('hist', 'hist', T('hist'))
        + row('sp', 'sp', T('sp'))
        + row('how', 'how', T('how'))
        + row('art', 'art', T('art'), T('art_s'))
        + banner()
        + `<div class="sk-g">${esc(T('aboutg'))}</div>`
        + row('about', 'info', t('about'))
        + row('dev', 'user', T('dev'), DEV, `<span class="sk-v">${esc(T('copy'))}</span>`)
        + (logged() ? row('out', 'out', T('out'), logged(), '') : row('in', 'user', T('in')));
    },
    lang() {
      return Object.keys(LN).map((k) => row('L:' + k, 'lang', LN[k], '', k === L ? svg('chk', 'ok') : '')).join('');
    },
    api() {
      CODES = [
        API_EP + 'LINK_TIKTOK',
        `const r = await fetch('${API_EP}' + encodeURIComponent(linkTikTok));\nconst j = await r.json();\nconsole.log(j.data.play);   // tanpa watermark\nconsole.log(j.data.hdplay); // HD\nconsole.log(j.data.music);  // audio`,
        `curl "${API_EP}LINK_TIKTOK"`
      ];
      const blk = (i, label) => `<div class="sk-g">${esc(label)}</div><pre class="sk-code">${esc(CODES[i])}</pre><button type="button" class="sk-lnk" data-a="cp:${i}">${esc(T('copy'))}</button>`;
      return `<p class="mut" style="margin:16px 0 0">${esc(T('note'))}</p>` + blk(0, T('ep')) + blk(1, 'JavaScript') + blk(2, 'cURL');
    },
    hist() {
      const h = S.g(hk(), []);
      if (!h.length) return empty(t('empty'));
      return h.map((x, i) => `<button type="button" class="sk-hi" data-a="h:${i}"><img src="${esc(x.cover)}" alt="" onerror="this.style.visibility='hidden'"><span>${esc(x.title || x.url)}<small style="display:block">${esc(new Date(x.ts).toLocaleString(L))}</small></span></button>`).join('')
        + `<button type="button" class="sk-lnk" data-a="hclear">${esc(t('clear'))}</button>`;
    },
    art() {
      const h = S.g(hk(), []);
      if (!h.length) return empty(T('noart'));
      return `<p class="mut" style="margin:14px 0 0">${esc(T('tap'))}</p><div class="sk-art">`
        + h.map((x, i) => `<button type="button" class="sk-tile" data-a="v:${i}"><img src="${esc(x.cover)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><i>${esc(x.title)}</i></button>`).join('') + '</div>';
    },
    auth() {
      const up = am === 'up';
      return `<div class="sk-tabs"><button type="button" data-a="m:in" class="${up ? '' : 'on'}">${esc(T('login'))}</button><button type="button" data-a="m:up" class="${up ? 'on' : ''}">${esc(T('reg'))}</button></div>`
        + `<input id="sk-au" placeholder="${esc(t('user'))}" autocomplete="username" maxlength="20" autocapitalize="off" spellcheck="false">`
        + `<input id="sk-ap" type="password" placeholder="${esc(t('pass'))}" autocomplete="${up ? 'new-password' : 'current-password'}">`
        + (up ? `<input id="sk-ap2" type="password" placeholder="${esc(T('pw2'))}" autocomplete="new-password">` : '')
        + `<p class="sk-err" role="alert"></p><button type="submit" class="sk-btn">${esc(up ? T('reg') : T('login'))}</button>`;
    }
  };
  const TITLE = { main: 'title', lang: 'lang', api: 'api', hist: 'hist', art: 'art' };

  function render() {
    const title = page === 'auth' ? T(am === 'up' ? 'reg' : 'login') : T(TITLE[page]);
    dlg.innerHTML = `<div class="sk-top"><button type="button" class="sk-ib" data-a="back" aria-label="${esc(T('back'))}"${page === 'main' ? ' style="visibility:hidden"' : ''}>${svg('back')}</button>`
      + `<b class="sk-h">${esc(title)}</b><button type="button" class="sk-ib" data-a="close" aria-label="${esc(T('close'))}">${svg('x')}</button></div>`
      + `<div class="sk-body">${page === 'auth' ? `<form novalidate>${PAGES.auth()}</form>` : PAGES[page]()}</div>`;
  }
  const show = (p, m) => { page = p; if (m) am = m; render(); if (!dlg.open) dlg.showModal(); };
  const later = (fn) => { dlg.close(); fn(); }; // tutup pengaturan, lalu jalankan aksi di halaman utama
  const toSection = (key) => {
    const h = document.querySelector(`[data-i="${key}"]`);
    if (h) scrollTo({ top: h.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' });
  };
  const copy = async (s) => {
    try { await navigator.clipboard.writeText(s); return true; } catch (_) { /* coba cara lama */ }
    const ta = document.createElement('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;opacity:0';
    dlg.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) { /* abaikan */ }
    ta.remove(); return ok;
  };

  async function playTile(btn, i) {
    const x = S.g(hk(), [])[i]; if (!x) return;
    btn.disabled = true;
    try {
      const d = await api(x.url);
      const m = d.images && d.images.length ? `<img src="${esc(d.images[0])}" alt="">` : `<video src="${esc(ab(d.play))}" controls autoplay playsinline></video>`;
      btn.outerHTML = `<div class="sk-tile">${m}</div>`;
    } catch (e) { btn.disabled = false; toast(t(e.message === 'net' ? 'e_net' : 'e_api')); }
  }

  async function submit() {
    const q = (s) => dlg.querySelector(s), err = (m) => { q('.sk-err').textContent = m; };
    const u = q('#sk-au').value, p = q('#sk-ap').value, p2 = q('#sk-ap2');
    if (am === 'up' && p2 && p !== p2.value) return err(T('mis'));
    $('#au').value = u; $('#ap').value = p; $('#ae').textContent = '';
    await auth(am === 'up'); // pakai fungsi akun yang sama dengan web, jadi data akun lama tetap kebaca
    if (logged()) dlg.close(); else err($('#ae').textContent || t('e_auth'));
  }

  dlg.addEventListener('submit', (e) => { e.preventDefault(); submit(); });
  dlg.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'close') dlg.close();
    else if (a === 'back') show('main');
    else if (['lang', 'api', 'hist', 'art'].includes(a)) show(a);
    else if (a.startsWith('L:')) { const s = $('#lang'); s.value = a.slice(2); s.dispatchEvent(new Event('change')); show('main'); }
    else if (a === 'dark') { $('#theme').click(); render(); }
    else if (a === 'auto') { S.s('auto', !S.g('auto', false)); render(); }
    else if (a === 'luxe') later(() => { const q = document.querySelector('dialog.lx'); if (q && !q.open) q.showModal(); });
    else if (a === 'batch') later(() => { setMode('batch'); scrollTo({ top: 0, behavior: 'smooth' }); $('#ub').focus(); });
    else if (a === 'sp' || a === 'how' || a === 'about') later(() => toSection(a));
    else if (a === 'dev') { if (await copy(DEV)) toast(T('copied')); }
    else if (a.startsWith('cp:')) { if (await copy(CODES[+a.slice(3)])) toast(T('copied')); }
    else if (a.startsWith('h:')) later(() => { const x = S.g(hk(), [])[+a.slice(2)]; if (x) { setMode('single'); $('#u').value = x.url; scrollTo({ top: 0, behavior: 'smooth' }); go(); } });
    else if (a === 'hclear') { S.s(hk(), []); renderHist(); render(); }
    else if (a.startsWith('v:')) playTile(b, +a.slice(2));
    else if (a.startsWith('m:')) { am = a.slice(2); render(); }
    else if (a === 'in') show('auth', 'in');
    else if (a === 'out') { S.s('cur', null); refresh(); toast(T('bye')); show('main'); }
  });

  /* ---- sambungkan ke tombol yang sudah ada ---- */
  const gear = $('#dxb');
  if (gear) gear.onclick = () => show('main'); // tombol ⚙ sekarang buka pengaturan baru
  const authBtn = $('#auth');
  authBtn.onclick = () => show(logged() ? 'main' : 'auth', 'in');
  const _refresh = refresh;
  refresh = () => { _refresh(); authBtn.textContent = logged() || t('login'); };
  const _applyLang = applyLang;
  applyLang = () => { _applyLang(); if (dlg.open) render(); const w = $('.sk-wait'); if (w) w.textContent = T('wait'); };
  applyLang();

  /* ---- auto download: begitu hasil link muncul, tombol Tanpa Watermark (atau Simpan semua foto) ditekan otomatis ---- */
  const res = $('#res');
  if (res) new MutationObserver(() => {
    if (!S.g('auto', false)) return;
    const c = res.querySelector('article.card:not(.sm):not([data-sk])'); if (!c) return;
    c.dataset.sk = '1';
    const b = c.querySelector('button[data-k="nowm"],button[data-k="imgs"]'); if (b) b.click();
  }).observe(res, { childList: true });

  /* ---- splash selesai: bersihkan elemennya ---- */
  setTimeout(() => { document.querySelectorAll('#sk-splash,.sk-wait').forEach((n) => n.remove()); }, 5800);
})();
