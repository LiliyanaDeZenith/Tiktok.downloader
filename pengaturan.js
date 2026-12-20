'use strict';

(() => {
  if (window.__skSet || typeof S === 'undefined' || typeof D === 'undefined') return;
  window.__skSet = 1;


  const DEV = '@liliyana.chan';
  const PLAY = 'https://play.google.com/store/apps/details?id=com.anthropic.claude';
  const ICON = 'https://i.ibb.co/p6xd7p71/6054fa4051a1bf1021c3f9f8c6c0f012.jpg';
  const API_EP = 'https://www.tikwm.com/api/?hd=1&url=';
  const BANNER2 = { src: 'https://i.ibb.co/vCchmLzM/62596ca64f6f7b27a9dbc17317163c8d.jpg', href: '' };


  [
    ['title', 'Pengaturan', 'Settings'], ['menu', 'Menu', 'Menu'], ['aboutg', 'Tentang', 'About'],
    ['luxe_s', 'Cari preset Alight Motion', 'Find Alight Motion presets'], ['lang', 'Bahasa', 'Language'],
    ['dark', 'Dark / Light', 'Dark / Light'], ['dark_s', 'Ganti tema tampilan', 'Switch the theme'],
    ['batch_s', 'Download banyak link sekaligus', 'Download many links at once'],
    ['api', 'API Keys Downloader', 'Downloader API keys'], ['api_s', 'Kode API, tinggal salin', 'API code, ready to copy'],
    ['auto', 'Auto download', 'Auto download'], ['auto_s', 'Link jadi, langsung kesimpen', 'Saves as soon as the link is ready'],
    ['hist', 'Riwayat', 'History'], ['sp', 'Sponsor', 'Sponsors'], ['how', 'Cara Gunakan', 'How to use'],
    ['art', 'Artefak', 'Artifacts'], ['art_s', 'Video dari history kamu', 'Videos from your history'],
    ['dev', 'Akun TikTok developer', 'Developer TikTok account'], ['out', 'Keluar', 'Log out'], ['in', 'Masuk / Daftar', 'Log in / Sign up'],
    ['login', 'Masuk', 'Log in'], ['reg', 'Daftar', 'Sign up'], ['pw2', 'Ulangi password', 'Repeat password'],
    ['mis', 'Password-nya nggak sama.', 'Passwords don’t match.'], ['bye', 'Udah keluar. Sampai ketemu lagi!', 'Logged out. See you!'],
    ['copy', 'Salin', 'Copy'], ['copied', 'Udah disalin ✓', 'Copied ✓'],
    ['note', 'Tanpa API key. Batas gratis: 1 request per detik.', 'No API key needed. Free limit: 1 request per second.'],
    ['ep', 'Endpoint', 'Endpoint'], ['noart', 'Belum ada video. Download dulu, nanti muncul di sini.', 'No videos yet. Download one and it shows up here.'],
    ['tap', 'Ketuk video untuk memutar', 'Tap a video to play it'], ['wait', 'Tunggu ya', 'Please wait'],
    ['back', 'Kembali', 'Back'], ['close', 'Tutup', 'Close'],
    ['acc', 'Akun', 'Account'], ['bwg', 'Banner Web', 'Web banner'], ['look', 'Tampilan', 'Appearance'], ['keys', 'Api Keys', 'API keys'], ['help', 'Bantuan', 'Help'],
    ['faq', 'FAQ', 'FAQ'], ['trb', 'Troubleshooting', 'Troubleshooting'], ['nosp', 'Belum ada sponsor.', 'No sponsors yet.'], ['about_t', 'Tentang SaveTok', 'About SaveTok'],
    ['profile', 'Profil', 'Profile'], ['viewp', 'Lihat profil', 'View profile'], ['chban', 'Ganti banner', 'Change banner'], ['dlc', 'Total download', 'Total downloads'],
    ['bnerr', 'Gambarnya nggak bisa dibuka.', 'Couldn’t open that image.'], ['gate', 'Masuk dulu biar riwayat dan artefak kamu kesimpen.', 'Log in so your history and artifacts stay saved.'],
    ['theme', 'Tema', 'Theme'], ['th_def', 'Default', 'Default'], ['th_def_s', 'Hitam dan putih', 'Black and white'],
    ['th_cl', 'Claude', 'Claude'], ['th_cl_s', 'Hangat dan tenang, terinspirasi Claude', 'Warm and calm, Claude-inspired'], ['th_ios', 'iOS', 'iOS'], ['th_ios_s', 'Tampilan bersih ala iOS', 'A clean iOS-inspired appearance'],
    ['chava', 'Ganti foto profil dari galeri', 'Change profile photo from gallery'], ['sp_s', 'Download Cloude di Play Store', 'Get Cloude on Google Play'],
    ['verr', 'Gagal dimuat. Ketuk untuk coba lagi.', 'Couldn’t load. Tap to retry.'], ['skip', 'Lewati', 'Skip'],
    ['adtag', 'Iklan · ketuk untuk buka video', 'Ad · tap to open the video'], ['adopen', 'Buka video iklan', 'Open the ad video'], ['snd', 'Suara', 'Sound'],
    ['luxe_t', 'Luxe', 'Luxe'], ['lk', 'Preset dari link', 'Presets from a link'], ['lk_s', 'Link video atau @username', 'Video link or @username'],
    ['kw', 'Cari kata kunci', 'Search by keyword'], ['kw_s', 'Hasil bisa diunduh MP4 atau MP3', 'Results as MP4 or MP3'],
    ['sg', 'Cari lagu', 'Search songs'], ['sg_s', 'Cari judul lagu, unduh MP3-nya', 'Search a title, get the MP3'],
    ['ph_kw', 'Ketik kata kunci…', 'Type a keyword…'], ['ph_sg', 'Ketik judul lagu…', 'Type a song title…'], ['go_s', 'Cari', 'Search'],
    ['more', 'Muat lagi', 'Load more'], ['kerr', 'Gagal ambil data', 'Couldn’t fetch data'], ['retry', 'Coba lagi', 'Try again'],
    ['none', 'Tidak ada hasil.', 'No results.'], ['dl', 'Download', 'Download']
  ].forEach(([k, id, en]) => { D.id['sk_' + k] = id; D.en['sk_' + k] = en; });
  const T = (k) => t('sk_' + k);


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
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5V22h16"/>', fix: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.1-.6-.6-2.1z"/>',
    theme: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.5-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.4-10-8.4z"/>',
    cl: '<path d="M2.5 12h19M3.8 7.3l16.4 9.4M7.3 3.8l9.4 16.4M12 2.5v19M16.7 3.8L7.3 20.2M20.2 7.3L3.8 16.7"/>', ext: '<path d="M7 17L17 7M8 7h9v9"/>',
    vol: '<path d="M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>', mute: '<path d="M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6"/>',
    dl: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', up: '<path d="M18 15l-6-6-6 6"/>', dn: '<path d="M6 9l6 6 6-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    go: '<path d="M9 18l6-6-6-6"/>', back: '<path d="M15 18l-6-6 6-6"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', chk: '<path d="M20 6L9 17l-5-5"/>'
  };
  const svg = (n, c = '') => `<svg class="sk-i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
  const sty = document.createElement('style');
  sty.textContent = `
.sk-st{position:fixed;top:auto;left:50%;right:auto;bottom:0;width:min(760px,100%);max-width:min(760px,100%);height:min(78dvh,760px);max-height:calc(100dvh - 44px);margin:0;padding:0;transform:translateX(-50%);border:0;border-top:1px solid var(--bd);border-radius:24px 24px 0 0;box-shadow:0 -16px 48px #0002;background:var(--bg);color:var(--tx)}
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
.sk-btn{width:100%;margin-top:10px;padding:14px;border:0;border-radius:12px;background:var(--ac);color:var(--ac-fg,#fff);font:inherit;font-weight:700;cursor:pointer}
.sk-hi{display:flex;align-items:center;gap:12px;width:100%;padding:10px 0;border:0;border-bottom:1px solid var(--bd);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.sk-hi img{flex:none;width:40px;height:52px;object-fit:cover;border-radius:6px;background:var(--bd)}
.sk-hi span{overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.sk-art{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:12px}
.sk-tile{position:relative;aspect-ratio:9/14;overflow:hidden;padding:0;border:0;border-radius:10px;background:#000;color:#fff;cursor:pointer}
.sk-tile img,.sk-tile video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sk-tile i{position:absolute;left:8px;right:8px;bottom:8px;font-style:normal;font-size:12px;text-align:left;text-shadow:0 1px 3px #000}
@media (prefers-reduced-motion:reduce){.sk-sw,.sk-sw:after{transition:none}}
.bar nav>#lang,.bar nav>#theme,.bar nav>#auth{display:none}
.sk-hide{display:none!important}
.sk-prof{display:block;width:100%;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.sk-bn,.sk-pbn{display:block;background:linear-gradient(135deg,var(--ac),#6c5ce7) center/cover}
.sk-bn{height:92px;margin-top:10px;border-radius:12px}
.sk-me{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--bd)}
.sk-av{display:grid;place-items:center;flex:none;width:46px;height:46px;border-radius:50%;background:var(--ac);color:var(--ac-fg,#fff);font-weight:700;text-transform:uppercase}
.sk-av-img{object-fit:cover}
.sk-pbn{height:140px;margin-top:16px;border-radius:12px}
.sk-pme{display:flex;align-items:center;gap:12px;margin:-26px 0 8px 12px}
.sk-pme .sk-av{width:64px;height:64px;font-size:24px;border:3px solid var(--bg)}
.sk-pme .sk-t{padding-top:26px}
.sk-st details{margin:0;padding:12px 0;border:0;border-bottom:1px solid var(--bd);border-radius:0;background:none}
.sk-st summary{font-weight:600}.sk-st details p{margin:8px 0 0;color:var(--mut)}
.sk-ol{margin:16px 0 0;padding-left:22px}.sk-ol li{padding:8px 0;line-height:1.5}
.sk-fr{padding:12px 0;border-bottom:1px solid var(--bd)}.sk-fr b,.sk-fr small{display:block}.sk-fr small{margin-top:2px}
.sk-spr{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--bd)}
.sk-sic{display:grid;place-items:center;flex:none;width:40px;height:40px;overflow:hidden;border-radius:10px;background:var(--bd);font-weight:700}
.sk-sic img{width:100%;height:100%;object-fit:cover}
.sk-gate{margin:26px 0 4px;text-align:center}.sk-gate img{width:72px;height:72px;border-radius:13%;object-fit:cover}.sk-gate p{margin:10px 0 0;color:var(--mut);font-size:14px}
dialog.lx{inset:0;width:100%;max-width:none;height:100%;max-height:none;margin:0;border:0;border-radius:0;box-shadow:none;padding:calc(16px + env(safe-area-inset-top,0px)) max(16px,calc((100% - 560px)/2)) 24px}
dialog.lx .lx-card,dialog.lx .lx-prof,dialog.lx .lx-vid{border:0;border-bottom:1px solid var(--bd);border-radius:0;background:none;box-shadow:none;padding-left:0;padding-right:0}
.sk-row{text-decoration:none}
.sk-ban.img{aspect-ratio:auto}.sk-ban.img img{height:auto}
.sk-sic.sk-cl{background:#c6613f}.sk-cl .sk-i{width:24px;height:24px;color:#fff}
.sk-dot{flex:none;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(0,0,0,.08)}
.sk-pet{position:fixed;right:14px;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:20;width:140px;height:150px;pointer-events:none}
.sk-pet-talk{position:absolute;right:0;bottom:calc(100% + 8px);width:max-content;max-width:min(220px,70vw);padding:9px 12px;border:1px solid var(--bd);border-radius:14px;background:var(--card);color:var(--tx);box-shadow:0 4px 18px #0002;font-size:13px;line-height:1.4;opacity:0;transform:translateY(5px);transition:opacity .18s,transform .18s;pointer-events:none}
.sk-pet-talk.on{opacity:1;transform:none}
.sk-pet-btn{position:relative;display:grid;place-items:center;width:140px;height:150px;padding:0;overflow:visible;border:0;border-radius:0;background:transparent;box-shadow:none;cursor:grab;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}
.sk-pet-btn.clicked{animation:sk-pet-click .42s cubic-bezier(.2,.8,.2,1)}
.sk-pet-btn:focus-visible{outline:2px solid var(--ac);outline-offset:3px}
.sk-pet-btn img{width:100%;height:100%;object-fit:contain;pointer-events:none}
.sk-pet-fallback{font-size:38px;color:var(--ac)}
.sk-pet.no-image .sk-pet-fallback{display:block}
.sk-pet.dragging .sk-pet-btn{animation:none;cursor:grabbing}
@keyframes sk-pet-click{0%{transform:scale(1)}38%{transform:scale(1.16)}68%{transform:scale(.94)}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.sk-pet-btn{animation:none!important}.sk-pet-talk{transition:none}}
@keyframes sk-sheet{from{opacity:0;transform:translate(-50%,28px) scale(.98)}to{opacity:1;transform:translate(-50%,0) scale(1)}}
@keyframes sk-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes sk-kb{from{transform:scale(1)}to{transform:scale(1.08) translate(-1.5%,-1%)}}
@keyframes sk-grad{0%{background-position:0 50%}50%{background-position:100% 50%}100%{background-position:0 50%}}
@keyframes sk-ring{0%{transform:scale(.92);opacity:.55}100%{transform:scale(1.4);opacity:0}}
@keyframes sk-spin{to{transform:rotate(360deg)}}
@keyframes sk-shine{to{background-position:200% 0}}
.sk-st[open]{animation:sk-sheet .34s cubic-bezier(.2,.8,.2,1)}
.sk-st.sk-prof-page{height:auto;max-height:min(76dvh,680px)}
.sk-st.sk-prof-page .sk-body{flex:0 1 auto}
.sk-go .sk-body>*{animation:sk-rise .45s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*30ms)}
.sk-row,.sk-hi{transition:background-color .18s}
.sk-row:active,.sk-hi:active{background:color-mix(in srgb,var(--tx) 6%,transparent)}
.sk-row .sk-i{transition:transform .28s cubic-bezier(.34,1.56,.64,1),color .2s}
.sk-row:active .sk-i:first-child{transform:scale(.86)}
.sk-row:hover .sk-i:last-child,.sk-row:focus-visible .sk-i:last-child{transform:translateX(3px)}
.sk-sw:after{transition:transform .38s cubic-bezier(.34,1.56,.64,1)}
.sk-ban.img img{animation:sk-kb 18s ease-in-out infinite alternate}
.sk-bn:not([style]),.sk-pbn:not([style]){background-size:220% 220%;animation:sk-grad 9s ease infinite}
.sk-av{position:relative}.sk-av:after{content:"";position:absolute;inset:-3px;border-radius:50%;border:2px solid var(--ac);opacity:0;animation:sk-ring 2.6s ease-out infinite}
.sk-cl svg{animation:sk-spin 16s linear infinite}
.sk-tile{transition:transform .2s}.sk-tile:active{transform:scale(.97)}
.logo span{background:linear-gradient(90deg,var(--ac),#ff9db0,var(--ac)) 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:sk-shine 5s linear infinite}
.btn{transition:transform .12s ease,opacity .2s}.btn:active:not(:disabled){transform:scale(.97)}
#dxb{transition:transform .5s cubic-bezier(.34,1.56,.64,1)}#dxb:hover,#dxb:active{transform:rotate(90deg)}
#res .card{animation:sk-rise .5s cubic-bezier(.2,.8,.2,1) both}
.hero>*{animation:sk-rise .35s cubic-bezier(.2,.8,.2,1) both}
@media (prefers-reduced-motion:reduce){.sk-st,.sk-st *,.sk-st *::before,.sk-st *::after,.sk-vw *,.sk-vw *::after,.sk-adskip,.logo span,.hero>*,#res .card,#dxb,.btn,.sk-ban img{animation:none!important;transition:none!important}}
html[data-skin=cloude]{--bg:#faf9f5;--card:#fff;--tx:#1f1e1d;--mut:#6f6e68;--bd:#e6e3d8;--ac:#c6613f;--ac-fg:#fff;color-scheme:light}
html[data-skin=cloude][data-theme=dark]{--bg:#262624;--card:#30302e;--tx:#faf9f5;--mut:#a9a69c;--bd:#42413d;--ac:#d97757;--ac-fg:#fff;color-scheme:dark}
@media (prefers-color-scheme:dark){html[data-skin=cloude]:not([data-theme=light]){--bg:#262624;--card:#30302e;--tx:#faf9f5;--mut:#a9a69c;--bd:#42413d;--ac:#d97757;--ac-fg:#fff;color-scheme:dark}}
html[data-skin=cloude] h1,html[data-skin=cloude] h2,html[data-skin=cloude] h3,html[data-skin=cloude] .logo,html[data-skin=cloude] .sk-h{font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;font-weight:500;letter-spacing:-.01em}
html[data-skin=cloude] .logo span{background-image:linear-gradient(90deg,var(--ac),#e8a27f,var(--ac))}
html[data-skin=cloude] .card,html[data-skin=cloude] .box{box-shadow:0 1px 2px rgba(31,30,29,.05),0 10px 28px rgba(31,30,29,.06)}
html[data-skin=cloude] input,html[data-skin=cloude] textarea,html[data-skin=cloude] select{border-radius:14px}
html[data-skin=cloude] .btn{border-radius:12px}
html[data-skin=ios]{--bg:#f2f2f7;--card:#fff;--tx:#1c1c1e;--mut:#6c6c70;--bd:#d1d1d6;--ac:#007aff;--ac-fg:#fff;color-scheme:light}
html[data-skin=ios][data-theme=dark]{--bg:#000;--card:#1c1c1e;--tx:#f2f2f7;--mut:#98989d;--bd:#38383a;--ac:#0a84ff;--ac-fg:#fff;color-scheme:dark}
@media (prefers-color-scheme:dark){html[data-skin=ios]:not([data-theme=light]){--bg:#000;--card:#1c1c1e;--tx:#f2f2f7;--mut:#98989d;--bd:#38383a;--ac:#0a84ff;--ac-fg:#fff;color-scheme:dark}}
html[data-skin=ios] .card,html[data-skin=ios] .box,html[data-skin=ios] details{box-shadow:0 2px 12px rgba(0,0,0,.06)}
html[data-skin=ios] .btn,html[data-skin=ios] input,html[data-skin=ios] textarea,html[data-skin=ios] select{border-radius:14px}
html[data-skin=ios] body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",sans-serif}
html[data-skin=ios] .bar{background:color-mix(in srgb,var(--card) 86%,transparent);backdrop-filter:saturate(180%) blur(18px);-webkit-backdrop-filter:saturate(180%) blur(18px);border-bottom-color:color-mix(in srgb,var(--bd) 65%,transparent)}
html[data-skin=ios] .logo{font-size:22px;letter-spacing:-.04em}
html[data-skin=ios] .hero{padding-top:38px;text-align:left}
html[data-skin=ios] .hero>h1{font-size:clamp(30px,7vw,42px);letter-spacing:-.045em}
html[data-skin=ios] .hero>.mut{font-size:16px}
html[data-skin=ios] .box{padding:18px;border-radius:24px}
html[data-skin=ios] .tabs{padding:4px;border-radius:13px;background:color-mix(in srgb,var(--bd) 48%,var(--bg));gap:4px}
html[data-skin=ios] .tabs button{padding:9px 12px;border:0;border-radius:10px;color:var(--mut)}
html[data-skin=ios] .tabs .on{background:var(--card);color:var(--tx);box-shadow:0 1px 4px #0002}
html[data-skin=ios] #u,html[data-skin=ios] #ub{background:color-mix(in srgb,var(--bd) 32%,var(--bg));border-color:transparent;border-radius:14px}
html[data-skin=ios] .btn{border-radius:999px}
html[data-skin=ios] .btn.pri{background:#007aff;border-color:#007aff;color:#fff}
html[data-skin=ios][data-theme=dark] .btn.pri{background:#0a84ff;border-color:#0a84ff}
html[data-skin=ios] .card:not(.box){border-radius:22px}
html[data-skin=ios] details{border-radius:16px}
html[data-skin=ios] .feats div{border-radius:18px}
html[data-skin=ios] dialog:not(.sk-st):not(.lx):not(.sk-vw){border:0;border-radius:24px}
html[data-skin=ios] .sk-st{border:0;border-top:1px solid var(--bd);border-radius:26px 26px 0 0}
html[data-skin=ios] .sk-st .sk-top{padding-top:calc(16px + env(safe-area-inset-top,0px))}
html[data-skin=ios] .sk-st .sk-g{color:#8e8e93}
html[data-skin=ios] .sk-st .sk-row{min-height:54px}
html[data-skin=ios] .sk-st .sk-btn{border-radius:14px;background:#007aff}
html[data-skin=ios][data-theme=dark] .sk-st .sk-btn{background:#0a84ff}
@media(max-width:600px){html[data-skin=ios] .wrap{padding-right:20px;padding-left:20px}html[data-skin=ios] .bar{padding-right:20px;padding-left:20px}html[data-skin=ios] .hero{margin-top:0}}
html.sk-fade *{transition:background-color .4s ease,color .4s ease,border-color .4s ease!important}
.sk-tile:before{content:"";position:absolute;top:8px;right:8px;z-index:1;border-style:solid;border-width:6px 0 6px 10px;border-color:transparent transparent transparent #fff}
.sk-tile:after{content:"";position:absolute;inset:50% 0 0;background:linear-gradient(transparent,rgba(0,0,0,.6));pointer-events:none}
.sk-tile i{z-index:1}
.sk-vw{inset:0;width:100%;max-width:none;height:100%;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:#000;color:#fff;overflow:hidden}
.sk-vw[open]{animation:sk-sheet .3s cubic-bezier(.2,.8,.2,1)}
.sk-vl{height:100%;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior:contain;scrollbar-width:none}.sk-vl::-webkit-scrollbar{display:none}
.sk-vi{position:relative;height:100%;overflow:hidden;background:#000;scroll-snap-align:start;scroll-snap-stop:always}
.sk-vp,.sk-vv{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.sk-vp{opacity:.9}
.sk-vs{position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border:3px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;opacity:0;animation:sk-spin .8s linear infinite}
.sk-vi.ld .sk-vs{opacity:1}
.sk-vi.er:after,.sk-vi.ps:after{content:"";position:absolute;left:50%;top:50%;margin:-24px 0 0 -16px;border-style:solid;border-width:24px 0 24px 40px;border-color:transparent transparent transparent rgba(255,255,255,.85)}
.sk-vi.er:after{content:attr(data-er);margin:30px 0 0;width:max-content;max-width:80%;transform:translateX(-50%);border:0;font-size:14px;text-align:center}
.sk-vc{position:absolute;left:14px;right:70px;bottom:calc(22px + env(safe-area-inset-bottom,0px));text-shadow:0 1px 4px #000;pointer-events:none}
.sk-vc b{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-weight:600}.sk-vc small{display:block;margin-top:4px;color:#fff;opacity:.8}
.sk-vb{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.25)}.sk-vb u{display:block;width:0;height:100%;background:#fff;text-decoration:none}
.sk-vx,.sk-vm{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));z-index:3;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:rgba(0,0,0,.4);cursor:pointer}
.sk-vx{left:12px}.sk-vm{right:12px}.sk-vx .sk-i,.sk-vm .sk-i{color:#fff}
dialog.sk-adfull{inset:0;width:100%;max-width:none;height:100%;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:#000;color:#fff;overflow:hidden}
.sk-adv{position:relative;width:100%;height:100%}
.sk-advid{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}
.sk-adtap{position:absolute;inset:0;z-index:1;cursor:pointer}
.sk-adskip{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));right:14px;z-index:3;padding:9px 16px;border:1px solid rgba(255,255,255,.5);border-radius:99px;background:rgba(0,0,0,.55);color:#fff;font:inherit;font-weight:600;cursor:pointer;animation:sk-rise .35s both}
.sk-adskip[hidden]{display:none}
.sk-adtag{position:absolute;left:14px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:2;padding:5px 10px;border-radius:99px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;pointer-events:none}
.sk-vct{position:absolute;top:calc(24px + env(safe-area-inset-top,0px));left:50%;z-index:3;transform:translateX(-50%);font-size:13px;opacity:.9;text-shadow:0 1px 3px #000;pointer-events:none}
.sk-va{position:absolute;right:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:3;display:flex;flex-direction:column;gap:12px}
.sk-vd,.sk-vn{display:grid;place-items:center;width:46px;height:46px;border:0;border-radius:50%;background:rgba(0,0,0,.45);cursor:pointer;transition:transform .15s,opacity .2s}
.sk-vd .sk-i,.sk-vn .sk-i{color:#fff}.sk-vd:active,.sk-vn:active{transform:scale(.9)}.sk-vd.busy{opacity:.5;pointer-events:none}
.sk-vn{position:absolute;right:12px;z-index:3}.sk-vn.up{top:calc(50% - 56px)}.sk-vn.dn{top:calc(50% + 10px)}.sk-vn[hidden]{display:none}
.sk-f{display:flex;align-items:center;gap:6px;margin:14px 0 4px}.sk-f input{flex:1;min-width:0}
.sk-sbtn{display:grid;place-items:center;flex:none;width:46px;height:46px;border:0;border-radius:50%;background:var(--ac);cursor:pointer}.sk-sbtn .sk-i{color:#fff}
.sk-sr{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--bd)}
.sk-sr img{flex:none;width:46px;height:60px;object-fit:cover;border-radius:8px;background:var(--bd)}
.sk-sr .sk-t b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-weight:600}
.sk-act{display:flex;flex-direction:column;gap:6px;flex:none}
.sk-pill{padding:6px 14px;border:1px solid var(--bd);border-radius:99px;background:none;color:var(--tx);font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:transform .12s,opacity .2s}
.sk-pill:active{transform:scale(.95)}.sk-pill.busy{opacity:.45;pointer-events:none}
.sk-ld{display:flex;align-items:center;gap:10px;margin-top:18px;color:var(--mut)}
.sk-ld:before{content:"";width:18px;height:18px;border:2px solid var(--bd);border-top-color:var(--ac);border-radius:50%;animation:sk-spin .8s linear infinite}
dialog.lx .lx-tabs{display:none}`;
  document.head.append(sty);

  const dlg = document.createElement('dialog');
  dlg.className = 'sk-st'; dlg.id = 'sk-st';
  document.body.append(dlg);
  const pet = document.createElement('aside');
  pet.className = 'sk-pet';
  pet.innerHTML = '<div id="sk-pet-talk" class="sk-pet-talk" role="status" aria-live="polite"></div><button type="button" class="sk-pet-btn" aria-label="Paimon; seret untuk pindahkan, ketuk untuk pesan" aria-controls="sk-pet-talk" aria-expanded="false"><img src="https://i.ibb.co/Fq4gbnY1/IMG-20261220-WA0012.png" alt="" draggable="false"><span class="sk-pet-fallback" hidden aria-hidden="true">✦</span></button>';
  document.body.append(pet);
  const petBtn = pet.querySelector('.sk-pet-btn'), petTalk = pet.querySelector('.sk-pet-talk');
  let petLine = 0;
  const savedPetPosition = S.g('paimon-position', null);
  const setPetPosition = (left, top, save = false) => {
    left = Math.max(0, Math.min(window.innerWidth - pet.offsetWidth, left));
    top = Math.max(0, Math.min(window.innerHeight - pet.offsetHeight, top));
    pet.style.left = left + 'px'; pet.style.top = top + 'px';
    pet.style.right = 'auto'; pet.style.bottom = 'auto';
    if (save) S.s('paimon-position', { left, top });
  };
  if (savedPetPosition && Number.isFinite(savedPetPosition.left) && Number.isFinite(savedPetPosition.top))
    setPetPosition(savedPetPosition.left, savedPetPosition.top);
  let drag = null, suppressPetClick = false;
  petBtn.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const r = pet.getBoundingClientRect();
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, left: r.left, top: r.top, moved: false };
    petBtn.setPointerCapture(e.pointerId);
  });
  petBtn.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return;
    drag.moved = true; pet.classList.add('dragging');
    setPetPosition(drag.left + e.clientX - drag.x, drag.top + e.clientY - drag.y);
  });
  const finishPetDrag = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    if (drag.moved) {
      const r = pet.getBoundingClientRect();
      setPetPosition(r.left, r.top, true);
      pet.classList.remove('dragging');
      suppressPetClick = true;
    }
    drag = null;
  };
  petBtn.addEventListener('pointerup', finishPetDrag);
  petBtn.addEventListener('pointercancel', finishPetDrag);
  petBtn.addEventListener('keydown', (e) => {
    const delta = e.shiftKey ? 20 : 8;
    const moves = { ArrowUp: [0, -delta], ArrowDown: [0, delta], ArrowLeft: [-delta, 0], ArrowRight: [delta, 0] };
    if (!moves[e.key]) return;
    e.preventDefault();
    const r = pet.getBoundingClientRect(), [dx, dy] = moves[e.key];
    setPetPosition(r.left + dx, r.top + dy, true);
  });
  window.addEventListener('resize', () => {
    if (pet.style.left) {
      const r = pet.getBoundingClientRect();
      setPetPosition(r.left, r.top, true);
    }
  });
  pet.querySelector('img').addEventListener('error', () => {
    pet.classList.add('no-image');
    pet.querySelector('img').hidden = true;
    pet.querySelector('.sk-pet-fallback').hidden = false;
  });
  petBtn.addEventListener('click', () => {
    if (suppressPetClick) { suppressPetClick = false; return; }
    petBtn.classList.remove('clicked');
    void petBtn.offsetWidth;
    petBtn.classList.add('clicked');
    const open = petTalk.classList.toggle('on');
    petBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      const lines = L === 'id'
        ? ['Halo! Aku Paimon, teman kecilmu di SaveTok ✨', 'Mau unduh video? Tempel tautannya di atas!', 'Klik aku kapan saja kalau butuh teman!']
        : ['Hi! I’m Paimon, your little SaveTok companion ✨', 'Ready to download? Paste a link above!', 'Tap me anytime if you need a little company!'];
      petTalk.textContent = lines[petLine++ % lines.length];
    }
  });
  dlg.addEventListener('close', () => { dlg.innerHTML = ''; gate = false; });

  let page = 'main', am = 'in', CODES = [], gate = false;
  const logged = () => S.g('cur', null);
  const skin = () => S.g('skin', 'default');
  const syncMeta = () => {
    const m = document.querySelector('meta[name="theme-color"]'); if (!m) return;
    setTimeout(() => { m.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#fff'; }, 60);
  };
  const setSkin = (k, quiet) => {
    const h = document.documentElement;
    if (!quiet) { h.classList.add('sk-fade'); setTimeout(() => h.classList.remove('sk-fade'), 500); }
    const next = ['cloude', 'ios'].includes(k) ? k : 'default';
    if (next === 'default') delete h.dataset.skin; else h.dataset.skin = next;
    S.s('skin', next); syncMeta();
  };
  const setSw = (b, on) => { const w = b.querySelector('.sk-sw'); if (w) w.classList.toggle('on', on); b.setAttribute('aria-checked', on); };
  const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const row = (a, ic, label, sub, end, attrs) =>
    `<button type="button" class="sk-row" data-a="${a}"${attrs || ''}>${svg(ic)}<span class="sk-t"><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>${end === undefined ? svg('go') : end}</button>`;
  const sw = (on) => `<span class="sk-sw${on ? ' on' : ''}"></span>`;
  const profileAvatar = (u) => {
    const image = S.g('avatar:' + u, null);
    return image ? `<img class="sk-av sk-av-img" src="${esc(image)}" alt="">` : `<span class="sk-av">${esc(u[0])}</span>`;
  };
  const banner = () => {
    if (!BANNER2.src) return '';
    const m = /\.(mp4|webm)(\?|#|$)/i.test(BANNER2.src)
      ? `<video src="${esc(BANNER2.src)}#t=0.001" muted loop autoplay playsinline preload="auto"></video>`
      : `<img src="${esc(BANNER2.src)}" alt="">`;
    return `<div class="sk-ban${/\.(mp4|webm)(\?|#|$)/i.test(BANNER2.src) ? '' : ' img'}">${BANNER2.href ? `<a href="${esc(BANNER2.href)}" target="_blank" rel="noopener">${m}</a>` : m}</div>`;
  };
  const empty = (m) => `<p class="mut" style="margin:20px 0 0">${esc(m)}</p>`;

  const qa = (ix) => { const q = t('q') || []; return ix.map((i) => q[i]).filter(Boolean).map((x) => `<details><summary>${esc(x[0])}</summary><p>${esc(x[1])}</p></details>`).join(''); };
  const PAGES = {
    main() {
      const A = !!S.g('auto', false), dk = isDark(), u = logged(), bn = u && S.g('pf:' + u, null);
      const acct = u
        ? `<button type="button" class="sk-prof" data-a="prof"><span class="sk-bn"${bn ? ` style="background-image:url('${bn}')"` : ''}></span><span class="sk-me">${profileAvatar(u)}<span class="sk-t"><b>${esc(u)}</b><small>${esc(T('viewp'))}</small></span>${svg('go')}</span></button>`
        : row('in', 'user', T('in'));
      return `<div class="sk-g">${esc(T('acc'))}</div>` + acct
        + row('dev', 'user', T('dev'), DEV, `<span class="sk-v">${esc(T('copy'))}</span>`)
        + banner()
        + `<div class="sk-g">${esc(T('menu'))}</div>`
        + row('luxe', 'luxe', 'Luxe', T('luxe_s'))
        + row('batch', 'batch', t('bat'), T('batch_s'))
        + row('auto', 'auto', T('auto'), T('auto_s'), sw(A), ` role="switch" aria-checked="${A}"`)
        + row('hist', 'hist', T('hist'))
        + row('art', 'art', T('art'), T('art_s'))
        + `<div class="sk-g">${esc(T('look'))}</div>`
        + row('dark', 'dark', T('dark'), T('dark_s'), sw(dk), ` role="switch" aria-checked="${dk}"`)
        + row('theme', 'theme', T('theme'), '', `<span class="sk-v">${esc(T(skin() === 'cloude' ? 'th_cl' : 'th_def'))}</span>${svg('go')}`)
        + row('lang', 'lang', T('lang'), '', `<span class="sk-v">${esc(LN[L] || L)}</span>${svg('go')}`)
        + `<div class="sk-g">${esc(T('keys'))}</div>` + row('api', 'api', T('api'), T('api_s'))
        + `<div class="sk-g">${esc(T('help'))}</div>`
        + row('how', 'book', T('how')) + row('faq', 'how', T('faq')) + row('trb', 'fix', T('trb')) + row('sp', 'sp', T('sp'))
        + `<div class="sk-g">${esc(T('aboutg'))}</div>` + row('about', 'info', t('about'));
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
    prof() {
      const u = logged(), bn = S.g('pf:' + u, null), n = S.g(hk(), []).length;
      return `<div class="sk-pbn"${bn ? ` style="background-image:url('${bn}')"` : ''}></div>`
        + `<div class="sk-pme">${profileAvatar(u)}<span class="sk-t"><b>${esc(u)}</b><small>${esc(T('dlc'))}: ${n}</small></span></div>`
        + row('pfavatar', 'user', T('chava'), '', '') + row('pfban', 'art', T('chban'), '', '')
        + '<input id="sk-avatar" type="file" accept="image/*" hidden><input id="sk-pf" type="file" accept="image/*" hidden>'
        + row('out', 'out', T('out'), '', '');
    },
    how() { return `<ol class="sk-ol">${t('s').map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`; },
    faq() { return qa([2, 3]); },
    trb() { return qa([0, 1, 4]); },
    about() {
      return `<p style="margin:18px 0 0;line-height:1.6">${esc(t('ab'))}</p>`
        + t('f').map((x) => { const p = x.split('|'); return `<div class="sk-fr"><b>${esc(p[0])}</b>${p[1] ? `<small>${esc(p[1])}</small>` : ''}</div>`; }).join('')
        + `<p class="mut" style="margin:18px 0 0">${esc(t('foot'))}</p>`;
    },
    luxe() { return row('luxe_open', 'luxe', T('lk'), T('lk_s')) + row('kw', 'search', T('kw'), T('kw_s')) + row('sg', 'music', T('sg'), T('sg_s')); },
    kw() { return searchForm('kw', T('ph_kw')); },
    sg() { return searchForm('sg', T('ph_sg')); },
    sp() {
      return `<a class="sk-row" href="${PLAY}" target="_blank" rel="noopener"><span class="sk-sic sk-cl">${svg('cl')}</span><span class="sk-t"><b>Cloude AI</b><small>${esc(T('sp_s'))}</small></span>${svg('ext')}</a>`;
    },
    theme() {
      const cur = skin();
      const r = (k, name, sub, color) => `<button type="button" class="sk-row" data-a="K:${k}"><span class="sk-dot" style="background:${color}"></span><span class="sk-t"><b>${esc(name)}</b><small>${esc(sub)}</small></span>${cur === k ? svg('chk', 'ok') : ''}</button>`;
      return r('default', T('th_def'), T('th_def_s'), '#111') + r('cloude', T('th_cl'), T('th_cl_s'), '#c6613f')
        + r('ios', T('th_ios'), T('th_ios_s'), '#007aff');
    },
    auth() {
      const up = am === 'up';
      return (gate ? `<div class="sk-gate"><img src="${ICON}" alt=""><p>${esc(T('gate'))}</p></div>` : '') + `<div class="sk-tabs"><button type="button" data-a="m:in" class="${up ? '' : 'on'}">${esc(T('login'))}</button><button type="button" data-a="m:up" class="${up ? 'on' : ''}">${esc(T('reg'))}</button></div>`
        + `<input id="sk-au" placeholder="${esc(t('user'))}" autocomplete="username" maxlength="20" autocapitalize="off" spellcheck="false">`
        + `<input id="sk-ap" type="password" placeholder="${esc(t('pass'))}" autocomplete="${up ? 'new-password' : 'current-password'}">`
        + (up ? `<input id="sk-ap2" type="password" placeholder="${esc(T('pw2'))}" autocomplete="new-password">` : '')
        + `<p class="sk-err" role="alert"></p><button type="submit" class="sk-btn">${esc(up ? T('reg') : T('login'))}</button>`;
    }
  };
  const TITLE = { main: 'title', lang: 'lang', api: 'api', hist: 'hist', art: 'art', faq: 'faq', trb: 'trb', theme: 'theme', luxe: 'luxe_t', kw: 'kw', sg: 'sg', how: 'how', sp: 'sp', prof: 'profile', about: 'about_t' };

  function render(anim) {
    const title = page === 'auth' ? T(am === 'up' ? 'reg' : 'login') : T(TITLE[page]);
    dlg.classList.toggle('sk-go', !!anim);
    dlg.classList.toggle('sk-prof-page', page === 'prof' || page === 'auth');
    dlg.innerHTML = `<div class="sk-top"><button type="button" class="sk-ib" data-a="back" aria-label="${esc(T('back'))}"${page === 'main' || (gate && page === 'auth') ? ' style="visibility:hidden"' : ''}>${svg('back')}</button>`
      + `<b class="sk-h">${esc(title)}</b><button type="button" class="sk-ib" data-a="close" aria-label="${esc(T('close'))}">${svg('x')}</button></div>`
      + `<div class="sk-body">${page === 'auth' ? `<form novalidate>${PAGES.auth()}</form>` : PAGES[page]()}</div>`;
    if (page === 'kw' || page === 'sg') paintSearch(page);
    if (anim) [...dlg.querySelector('.sk-body').children].forEach((e, i) => e.style.setProperty('--i', Math.min(i, 16)));
  }
  const show = (p, m) => { page = p; if (m) am = m; render(true); if (!dlg.open) { dlg.showModal(); if (gate) document.activeElement.blur(); } };
  const later = (fn) => { dlg.close(); fn(); };
  const copy = async (s) => {
    try { await navigator.clipboard.writeText(s); return true; } catch (_) {  }
    const ta = document.createElement('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;opacity:0';
    dlg.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {  }
    ta.remove(); return ok;
  };


  async function submit() {
    const q = (s) => dlg.querySelector(s), err = (m) => { q('.sk-err').textContent = m; };
    const u = q('#sk-au').value, p = q('#sk-ap').value, p2 = q('#sk-ap2');
    if (am === 'up' && p2 && p !== p2.value) return err(T('mis'));
    $('#au').value = u; $('#ap').value = p; $('#ae').textContent = '';
    await auth(am === 'up');
    if (logged()) dlg.close(); else err($('#ae').textContent || t('e_auth'));
  }

  const pickImage = (file, square = false) => new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => {
        const c = document.createElement('canvas');
        if (square) {
          const size = Math.min(512, im.width, im.height), sx = (im.width - size) / 2, sy = (im.height - size) / 2;
          c.width = size; c.height = size;
          c.getContext('2d').drawImage(im, sx, sy, size, size, 0, 0, size, size);
        } else {
          const w = Math.min(900, im.width);
          c.width = w; c.height = Math.round(im.height * w / im.width);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        }
        ok(c.toDataURL('image/jpeg', 0.82));
      };
      im.onerror = no; im.src = r.result;
    };
    r.onerror = no; r.readAsDataURL(file);
  });
  dlg.addEventListener('change', async (e) => {
    if (!['sk-pf', 'sk-avatar'].includes(e.target.id) || !e.target.files[0]) return;
    const u = logged();
    try {
      if (!u) return;
      const file = e.target.files[0];
      S.s((e.target.id === 'sk-avatar' ? 'avatar:' : 'pf:') + u, await pickImage(file, e.target.id === 'sk-avatar'));
      render();
    } catch (_) { toast(T('bnerr')); }
    finally { e.target.value = ''; }
  });
  dlg.addEventListener('submit', (e) => {
    e.preventDefault(); const k = e.target.dataset.f;
    if (k) { const q = e.target.querySelector('input').value.trim(); if (q) { SR[k].q = q; runSearch(k, false); } return; }
    submit();
  });
  dlg.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'close') dlg.close();
    else if (a === 'back') show(page === 'kw' || page === 'sg' ? 'luxe' : 'main');
    else if (['lang', 'api', 'hist', 'art', 'faq', 'trb', 'how', 'sp', 'about', 'theme', 'luxe', 'kw', 'sg'].includes(a)) show(a);
    else if (a === 'prof') { if (logged()) show('prof'); }
    else if (a.startsWith('L:')) { const s = $('#lang'); s.value = a.slice(2); s.dispatchEvent(new Event('change')); show('main'); }
    else if (a === 'dark') { $('#theme').click(); setSw(b, isDark()); syncMeta(); }
    else if (a === 'auto') { const v = !S.g('auto', false); S.s('auto', v); setSw(b, v); }
    else if (a.startsWith('K:')) { setSkin(a.slice(2)); render(); }
    else if (a === 'luxe_open') later(() => { const q = document.querySelector('dialog.lx'); if (q && !q.open) q.showModal(); });
    else if (a.startsWith('dd:')) { const [, k, i, f] = a.split(':'); searchDl(b, k, +i, f); }
    else if (a.startsWith('more:')) runSearch(a.slice(5), true);
    else if (a.startsWith('retry:')) runSearch(a.slice(6), SR[a.slice(6)].list.length > 0);
    else if (a === 'batch') later(() => { setMode('batch'); scrollTo({ top: 0, behavior: 'smooth' }); $('#ub').focus(); });
    else if (a === 'pfavatar') dlg.querySelector('#sk-avatar').click();
    else if (a === 'pfban') dlg.querySelector('#sk-pf').click();
    else if (a === 'dev') { if (await copy(DEV)) toast(T('copied')); }
    else if (a.startsWith('cp:')) { if (await copy(CODES[+a.slice(3)])) toast(T('copied')); }
    else if (a.startsWith('h:')) later(() => { const x = S.g(hk(), [])[+a.slice(2)]; if (x) { setMode('single'); $('#u').value = x.url; scrollTo({ top: 0, behavior: 'smooth' }); go(); } });
    else if (a === 'hclear') { S.s(hk(), []); renderHist(); render(); }
    else if (a.startsWith('v:')) openViewer(+a.slice(2));
    else if (a.startsWith('m:')) { am = a.slice(2); render(); }
    else if (a === 'in') show('auth', 'in');
    else if (a === 'out') { S.s('cur', null); refresh(); toast(T('bye')); show('main'); }
  });


  let tkLast = 0;
  async function tk(path, params) {
    const qs = new URLSearchParams(params).toString(), base = 'https://www.tikwm.com/api/' + path;
    let why = 'network';
    for (let n = 0; n < 3; n++) {
      const w = 1200 - (Date.now() - tkLast); if (w > 0) await new Promise((r) => setTimeout(r, w));
      tkLast = Date.now();
      let limited = false;
      const tries = [
        () => fetch(base, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: qs }),
        () => fetch(base + '?' + qs),
        ...PX.slice(1).map((p) => () => fetch(p + encodeURIComponent(base + '?' + qs)))
      ];
      for (const attempt of tries) {
        let j; try { j = await (await attempt()).json(); } catch (_) { continue; }
        if (j && j.code === 0 && j.data) return j.data;
        why = (j && j.msg) || 'api';
        if (/limit/i.test(why)) { limited = true; break; }
      }
      if (!limited) break;
    }
    throw new Error(why);
  }
  const SR = { kw: { q: '', list: [], cur: 0, more: false, busy: false, err: '' }, sg: { q: '', list: [], cur: 0, more: false, busy: false, err: '' } };
  const dur = (n) => { n = +n || 0; return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'); };
  const searchForm = (k, ph) => `<form class="sk-f" data-f="${k}" novalidate><input value="${esc(SR[k].q)}" placeholder="${esc(ph)}" enterkeyhint="search" autocomplete="off" autocapitalize="off"><button type="submit" class="sk-sbtn" aria-label="${esc(T('go_s'))}">${svg('search')}</button></form><div id="sk-sr"></div>`;
  function paintSearch(k) {
    const box = dlg.querySelector('#sk-sr'); if (!box || page !== k) return;
    const R = SR[k], img = (u) => `<img src="${esc(ab(u || ''))}" alt="" onerror="this.style.visibility='hidden'">`;
    let h = R.list.map((x, i) => k === 'kw'
      ? `<div class="sk-sr">${img(x.cover || x.origin_cover)}<span class="sk-t"><b>${esc(x.title || '')}</b><small>@${esc((x.author || {}).unique_id || '')} · ${dur(x.duration)}</small></span><span class="sk-act"><button type="button" class="sk-pill" data-a="dd:kw:${i}:4">MP4</button><button type="button" class="sk-pill" data-a="dd:kw:${i}:3">MP3</button></span></div>`
      : `<div class="sk-sr">${img(x.cover)}<span class="sk-t"><b>${esc(x.title)}</b><small>${esc(x.author)} · ${dur(x.dur)}</small></span><span class="sk-act"><button type="button" class="sk-pill" data-a="dd:sg:${i}:3">MP3</button></span></div>`).join('');
    if (R.busy) h += `<div class="sk-ld">${esc(t('wait'))}</div>`;
    else if (R.err === 'none') h += empty(T('none'));
    else if (R.err) h += `<p class="sk-err" style="margin-top:16px">${esc(T('kerr'))}: ${esc(R.err)}</p><button type="button" class="sk-lnk" data-a="retry:${k}">${esc(T('retry'))}</button>`;
    else if (R.more) h += `<button type="button" class="sk-lnk" data-a="more:${k}">${esc(T('more'))}</button>`;
    box.innerHTML = h;
  }
  async function runSearch(k, more) {
    const R = SR[k]; if (R.busy || !R.q) return;
    R.busy = true; R.err = '';
    if (!more) { R.list = []; R.cur = 0; R.more = false; }
    paintSearch(k);
    try {
      const d = await tk('feed/search', { keywords: R.q, count: 12, cursor: more ? R.cur : 0, web: 1, hd: 1 });
      const vids = d.videos || [];
      if (k === 'kw') R.list = R.list.concat(vids.filter((v) => v.play || v.hdplay));
      else {
        const toks = R.q.toLowerCase().split(/\s+/).filter(Boolean), seen = new Map(R.list.map((x) => [x.id, x]));
        vids.forEach((v) => {
          const m = v.music_info; if (!m || !m.play || !m.id) return;
          const c = seen.get(m.id) || { id: m.id, title: m.title || '', author: m.author || '', cover: m.cover || v.cover, play: m.play, dur: m.duration, n: 0, s: 0 };
          c.n++; const hay = (c.title + ' ' + c.author).toLowerCase(); c.s = toks.filter((w) => hay.includes(w)).length; seen.set(m.id, c);
        });
        R.list = [...seen.values()].sort((a, b) => b.s - a.s || b.n - a.n);
      }
      R.cur = d.cursor != null ? d.cursor : R.cur + 12; R.more = !!d.hasMore;
      if (!R.list.length) R.err = 'none';
    } catch (e) { R.err = e.message || 'API'; }
    R.busy = false; paintSearch(k);
  }
  async function searchDl(btn, k, i, f) {
    const x = SR[k].list[i]; if (!x) return;
    btn.classList.add('busy');
    try {
      if (k === 'sg') await dl(ab(x.play), `savetok_${x.id}_audio.mp3`);
      else if (f === '4') await dl(ab(x.play || x.hdplay), fn({ id: x.video_id || x.id }, 'nowm', 'mp4'));
      else await dl(ab((x.music_info || {}).play || x.music), fn({ id: x.video_id || x.id }, 'audio', 'mp3'));
    } finally { btn.classList.remove('busy'); }
  }


  const vw = document.createElement('dialog');
  vw.className = 'sk-vw'; document.body.append(vw);
  let vq = Promise.resolve(), vmuted = false, vcur = -1, vobs = null;
  vw.addEventListener('close', () => { if (vobs) vobs.disconnect(); vw.querySelectorAll('video').forEach((v) => v.pause()); vw.innerHTML = ''; vcur = -1; });
  const vEnsure = (i, pre) => {
    const sec = vw.querySelector(`.sk-vi[data-i="${i}"]`); if (!sec) return Promise.resolve();
    if (sec._p) { const v0 = sec.querySelector('video'); if (v0 && !pre) v0.preload = 'auto'; return sec._p; }
    const x = S.g(hk(), [])[i]; sec.classList.add('ld'); sec.classList.remove('er');
    return (sec._p = (vq = vq.then(async () => {
      try {
        const d = await api(x.url); sec._d = d;
        if (d.images && d.images.length) { const m = new Image(); m.className = 'sk-vv'; m.src = d.images[0]; sec.querySelector('.sk-vp').after(m); sec.classList.remove('ld'); return; }
        const v = document.createElement('video');
        v.className = 'sk-vv'; v.src = ab(d.play); v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = pre ? 'metadata' : 'auto'; v.muted = vmuted;
        v.addEventListener('timeupdate', () => { const u = sec.querySelector('.sk-vb u'); if (u && v.duration) u.style.width = (v.currentTime / v.duration * 100) + '%'; });
        v.addEventListener('loadeddata', () => sec.classList.remove('ld'));
        v.addEventListener('error', () => { sec.classList.remove('ld'); sec.classList.add('er'); sec._p = null; });
        sec.querySelector('.sk-vp').after(v);
      } catch (e) { sec.classList.remove('ld'); sec.classList.add('er'); sec._p = null; }
    })));
  };
  async function vActivate(i) {
    if (i === vcur) return; vcur = i; vSync(i);
    vw.querySelectorAll('.sk-vi').forEach((n, j) => { const v = n.querySelector('video'); if (v && j !== i) v.pause(); });
    await vEnsure(i);
    if (vcur !== i) return;
    const v = vw.querySelector(`.sk-vi[data-i="${i}"] video`);
    if (v) { v.muted = vmuted; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); }
    vEnsure(i + 1, true);
  }
  function openViewer(start) {
    const h = S.g(hk(), []); if (!h[start]) return;
    vw.innerHTML = `<button type="button" class="sk-vx" data-v="x" aria-label="${esc(T('close'))}">${svg('back')}</button>`
      + `<button type="button" class="sk-vm" data-v="m" aria-label="${esc(T('snd'))}">${svg(vmuted ? 'mute' : 'vol')}</button>`
      + `<span class="sk-vct"></span><div class="sk-va"><button type="button" class="sk-vd" data-v="dl" aria-label="${esc(T('dl'))}">${svg('dl')}</button></div>`
      + (h.length > 1 ? `<button type="button" class="sk-vn up" data-v="u" aria-label="↑" hidden>${svg('up')}</button><button type="button" class="sk-vn dn" data-v="d" aria-label="↓" hidden>${svg('dn')}</button>` : '') + '<div class="sk-vl">'
      + h.map((x, i) => `<section class="sk-vi" data-i="${i}" data-er="${esc(T('verr'))}"><img class="sk-vp" src="${esc(x.cover)}" alt="" onerror="this.style.visibility='hidden'"><div class="sk-vs"></div>`
        + `<div class="sk-vc"><b>${esc(x.title || '')}</b><small>${esc(new Date(x.ts).toLocaleDateString(L))}</small></div><i class="sk-vb"><u></u></i></section>`).join('') + '</div>';
    vw.showModal(); vSync(start);
    const list = vw.querySelector('.sk-vl'), items = [...list.children];
    vcur = -1; if (vobs) vobs.disconnect();
    vobs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && e.intersectionRatio > 0.6) vActivate(+e.target.dataset.i); }), { root: list, threshold: [0.6] });
    items.forEach((n) => vobs.observe(n));
    items[start].scrollIntoView({ block: 'start' });
  }
  vw.addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]');
    if (b) {
      const kv = b.dataset.v;
      if (kv === 'x') vw.close();
      else if (kv === 'u' || kv === 'd') { const l = vw.querySelector('.sk-vl'); l.scrollBy({ top: (kv === 'd' ? 1 : -1) * l.clientHeight, behavior: 'smooth' }); }
      else if (kv === 'dl') vDownload(b);
      else { vmuted = !vmuted; vw.querySelectorAll('video').forEach((v) => { v.muted = vmuted; }); b.innerHTML = svg(vmuted ? 'mute' : 'vol'); }
      return;
    }
    const sec = e.target.closest('.sk-vi'); if (!sec) return;
    if (sec.classList.contains('er')) { vEnsure(+sec.dataset.i).then(() => { vcur = -1; vActivate(+sec.dataset.i); }); return; }
    const v = sec.querySelector('video'); if (!v) return;
    if (v.paused) { v.play().catch(() => {}); sec.classList.remove('ps'); } else { v.pause(); sec.classList.add('ps'); }
  });

  function vSync(i) {
    const n = vw.querySelectorAll('.sk-vi').length, c = vw.querySelector('.sk-vct');
    if (c) c.textContent = n > 1 ? (i + 1) + ' / ' + n : '';
    const up = vw.querySelector('.sk-vn.up'), dn = vw.querySelector('.sk-vn.dn');
    if (up) up.hidden = i <= 0;
    if (dn) dn.hidden = i >= n - 1;
  }
  async function vDownload(btn) {
    const sec = vw.querySelector(`.sk-vi[data-i="${vcur}"]`), d = sec && sec._d;
    if (!d) { toast(t('wait')); return; }
    btn.classList.add('busy');
    try { if (d.images && d.images.length) await ACT.imgs(d); else await dl(d.play, fn(d, 'nowm', 'mp4')); } finally { btn.classList.remove('busy'); }
  }
  document.addEventListener('keydown', (e) => {
    if (!vw.open) return;
    const down = e.key === 'ArrowDown' || e.key === 'PageDown', up = e.key === 'ArrowUp' || e.key === 'PageUp';
    if (!down && !up) return;
    e.preventDefault(); const l = vw.querySelector('.sk-vl'); if (l) l.scrollBy({ top: (down ? 1 : -1) * l.clientHeight, behavior: 'smooth' });
  });


  const AD_LINKS = [
    'https://vt.tiktok.com/ZSGr5chhY/', 'https://vt.tiktok.com/ZSGkBXpBC/', 'https://vt.tiktok.com/ZSGkBu1Mo/',
    'https://vt.tiktok.com/ZSGkBFuYX/', 'https://vt.tiktok.com/ZSGkhuEwf/'
  ];
  const adCache = {};
  const adLoad = (u) => adCache[u] || (adCache[u] = api(u).catch((e) => { delete adCache[u]; throw e; }));
  function enhanceAd(ad) {
    const fin = ad.querySelector('[data-a="fin"]'); if (!fin || fin.dataset.sk) return;
    fin.dataset.sk = '1';
    const n = ((S.g('spr', {}) || {}).ad | 0), link = AD_LINKS[n % AD_LINKS.length], next = AD_LINKS[(n + 1) % AD_LINKS.length];
    [...ad.children].forEach((c) => { c.style.display = 'none'; });
    ad.classList.add('sk-adfull');
    const box = document.createElement('div'); box.className = 'sk-adv';
    box.innerHTML = `<div class="sk-adtap" data-sk="open" data-href="${esc(link)}" role="button" tabindex="0" aria-label="${esc(T('adopen'))}"></div>`
      + `<button type="button" class="sk-adskip" data-a="fin" hidden>${esc(T('skip'))} ›</button><small class="sk-adtag">${esc(T('adtag'))}</small><i class="sk-vb"><u></u></i>`;
    ad.append(box);
    const skip = () => { box.querySelector('.sk-adskip').hidden = false; };
    adLoad(link).then((d) => {
      const v = document.createElement('video');
      v.className = 'sk-advid'; v.src = ab(d.play); v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
      v.addEventListener('ended', skip);
      v.addEventListener('error', () => setTimeout(skip, 4000));
      v.addEventListener('timeupdate', () => { const u = box.querySelector('.sk-vb u'); if (u && v.duration) u.style.width = (v.currentTime / v.duration * 100) + '%'; });
      box.prepend(v);
      v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
      setTimeout(() => adLoad(next).catch(() => {}), 2500);
    }, () => setTimeout(skip, 4000));
  }
  new MutationObserver(() => { const f = document.querySelector('dialog[open] [data-a="fin"]'); if (f) enhanceAd(f.closest('dialog')); })
    .observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true });
  document.addEventListener('click', (e) => { const o = e.target.closest('[data-sk="open"]'); if (o) window.open(o.dataset.href, '_blank', 'noopener'); });
  document.addEventListener('close', (e) => {
    if (e.target.classList && e.target.classList.contains('sk-adfull')) e.target.querySelectorAll('video').forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
  }, true);


  function fixPremium() {
    const prn = document.getElementById('prn');
    if (!prn || prn.dataset.sk) return;
    prn.dataset.sk = '1';
    const host = prn.parentElement; if (!host) return;
    const p = Object.assign({ wa: 0, tt: 0, gm: 0, ad: 0 }, S.g('spr', {}));
    if (!p.gm) { p.gm = 1; S.s('spr', p); }
    const kids = [...host.children], at = (n) => kids.findIndex((k) => new RegExp('^\\s*' + n + '\\.\\s').test(k.textContent));
    const i3 = at(3), i4 = at(4);
    if (i3 > -1) kids.slice(i3, i4 > i3 ? i4 : i3 + 1).forEach((k) => k.remove());
    host.querySelectorAll('[data-a="game"]').forEach((b) => { const r = b.closest('.fr'); if (r) r.remove(); else b.remove(); });
    if (i4 > -1) {
      const w = document.createTreeWalker(kids[i4], NodeFilter.SHOW_TEXT); let nd, first = true;
      while ((nd = w.nextNode())) {
        if (first && /^\s*4\./.test(nd.nodeValue)) { nd.nodeValue = nd.nodeValue.replace(/^\s*4\./, '3.'); first = false; }
        nd.nodeValue = nd.nodeValue.replace(/HoYoverse/gi, 'Cloude');
      }
    }
    prn.textContent = prn.textContent.replace(/\b4(?=\s*(tahap|tugas|langkah|steps?|tasks?))/i, '3');
  }
  new MutationObserver(() => { if (document.getElementById('prn')) fixPremium(); }).observe(document.body, { childList: true, subtree: true });


  const gear = $('#dxb');
  if (gear) gear.onclick = () => show('main');
  $('#nav-download').onclick = () => {
    if (dlg.open) dlg.close();
    const ai = document.getElementById('sk-ai-dlg');
    if (ai && ai.open) ai.close();
    scrollTo({ top: 0, behavior: 'smooth' });
    $('#nav-download').classList.add('active');
    $('#nav-download').setAttribute('aria-current', 'page');
    ['nav-profile', 'nav-ai', 'nav-settings'].forEach((id) => {
      document.getElementById(id).classList.remove('active');
      document.getElementById(id).removeAttribute('aria-current');
    });
  };
  $('#nav-profile').onclick = () => {
    $('#nav-profile').classList.add('active');
    ['nav-download', 'nav-ai', 'nav-settings'].forEach((id) => document.getElementById(id).classList.remove('active'));
    if (logged()) show('prof');
    else show('auth', 'in');
  };
  $('#nav-ai').onclick = () => {
    $('#nav-ai').classList.add('active');
    ['nav-download', 'nav-profile', 'nav-settings'].forEach((id) => document.getElementById(id).classList.remove('active'));
    window.__skOpenAI();
  };
  $('#nav-settings').onclick = () => {
    $('#nav-settings').classList.add('active');
    ['nav-download', 'nav-profile', 'nav-ai'].forEach((id) => document.getElementById(id).classList.remove('active'));
    show('main');
  };
  const authBtn = $('#auth');
  authBtn.onclick = () => show(logged() ? 'main' : 'auth', 'in');
  const _refresh = refresh;
  refresh = () => { _refresh(); authBtn.textContent = logged() || t('login'); };
  function moveOut() {
    ['how', 'hist', 'faq', 'about', 'sp'].forEach((k) => { const h = document.querySelector(`h2[data-i="${k}"]`), sec = h && h.closest('section'); if (sec) sec.classList.add('sk-hide'); });
    const f = $('#feats'); if (f) f.classList.add('sk-hide');
  }
  const _applyLang = applyLang;
  applyLang = () => { _applyLang(); if (dlg.open) render(); moveOut(); };
  applyLang();
  setSkin(skin(), true);


  const res = $('#res');
  if (res) new MutationObserver(() => {
    if (!S.g('auto', false)) return;
    const c = res.querySelector('article.card:not(.sm):not([data-sk])'); if (!c) return;
    c.dataset.sk = '1';
    const b = c.querySelector('button[data-k="nowm"],button[data-k="imgs"]'); if (b) b.click();
  }).observe(res, { childList: true });


})();
