// FILE PATH: /game.js  (put directly in the main page of repo: pond master (game repo), no folder)
// Pond Master - game screens. All coins / purchases are decided by the server (api-client.js).
// This file only draws the game and sends the player's taps to the server.
// The pond itself (water, fish, food) is in pond.js, texts in i18n.js, sounds in sound.js.
(function () {
  'use strict';

  var CFG0 = window.PM_CONFIG || {};
  var TG = window.Telegram && window.Telegram.WebApp;
  var t = I18N.t;
  try {
    if (TG) {
      TG.ready();
      TG.expand();
      if (TG.setHeaderColor) TG.setHeaderColor('#2a6e12');
      if (TG.setBackgroundColor) TG.setBackgroundColor('#2a6e12');
      if (TG.disableVerticalSwipes) TG.disableVerticalSwipes();
    }
  } catch (e) { /* old Telegram version */ }

  // pictures for each fish id (new fish: add a line here + on the server)
  var ASSET = {
    clown: { h: S.ch, f: [S.c1, S.c2, S.c3, S.c4], bg: '#fde4d0', s: 1 },
    tang: { h: S.th, f: [S.t1, S.t2, S.t3, S.t4], bg: '#d8ecff', s: 1 },
    // s = size in the pond (1 = normal). More frames = smoother swimming.
    turtle: { h: S.tuh, f: [S.tu1, S.tu2, S.tu3, S.tu4], bg: '#dff3cf', s: 1.1 },
    koi: { h: S.koh, f: [S.ko1, S.ko2, S.ko3, S.ko4], bg: '#ffe6e2', s: 1.05 },
    puffer: { h: S.puh, f: [S.pu1, S.pu2, S.pu3, S.pu4], bg: '#fff1c8', s: 1 },
    angel: { h: S.anh, f: [S.an1, S.an2, S.an3, S.an4], bg: '#ece4ff', s: 1 }
  };
  var TABS = [['pond', '🌊', 'pond'], ['fish', '🐟', 'fish'], ['task', '📅', 'tasks'], ['friends', '🎁', 'friends'], ['wallet', '👛', 'wallet']];
  var TASK_ICON = { news: '📣', feed: '🐟', three: '🌊', inv1: '🎁', inv3: '👥' };
  var FATAL_CODES = { expired: 1, unauthorized: 1, banned: 1, no_telegram: 1 };
  var IC = {
    globe: '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>',
    on: '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 9c1.4 1.7 1.4 4.3 0 6M19 6.5c3 3.3 3 7.7 0 11"/></svg>',
    off: '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/></svg>',
    food: '<svg viewBox="0 0 40 40" width="34" height="34"><path d="M10 14 Q8 34 14 36 H26 Q32 34 30 14Z" fill="#c98a3c" stroke="#7a4a14" stroke-width="2.4"/><path d="M8 14 Q20 6 32 14 Q20 20 8 14Z" fill="#e7b25f" stroke="#7a4a14" stroke-width="2.4"/><circle cx="16" cy="27" r="3" fill="#7a4a14"/><circle cx="24" cy="25" r="2.4" fill="#7a4a14"/><circle cx="21" cy="31" r="2" fill="#7a4a14"/></svg>'
  };

  var st = null; // player state (always a copy of what the server sent)
  var CFG = null; // game settings from the server (prices, rewards)
  var ME = { name: 'Guest', username: '', id: 0 };
  var FISH = [];
  var offset = 0; // server time - phone time
  var hiddenAt = 0;

  var $ = function (s) { return document.querySelector(s); };
  var by = function (id) { return FISH.find(function (f) { return f.id === id; }); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var now = function () { return Date.now() + offset; };
  var today = function () { return new Date(now()).toISOString().slice(0, 10); };
  var num = function (n) { return Number(n).toLocaleString('en'); };
  var fname = function (f) { return t('f_' + f.id) === 'f_' + f.id ? f.n : t('f_' + f.id); };

  var FEEDS = [];
  var feedBy = function (id) { return FEEDS.find(function (f) { return f.id === id; }); };
  var FEED_UI = {
    normal: { bg: '#efe0c8', e: '🌾', col: '#9a5f2a' }, silver: { bg: '#e6eaee', e: '🥈', col: '#c3ccd4' },
    platinum: { bg: '#dfeefc', e: '💠', col: '#6fc3f0' }, diamond: { bg: '#dff7fb', e: '💎', col: '#4fe0e8' },
    crystal: { bg: '#f1e4ff', e: '🔮', col: '#b883ff' }, legend: { bg: '#ffe9b8', e: '👑', col: '#ffc233' }
  };
  var usd = function (g) { var v = g / CFG.goldPerUsd; return '$' + (v < 0.1 ? v.toFixed(3) : v.toFixed(2)); };
  var pnum = function (n) { return Number(n).toLocaleString('en'); };
  var pend = function () { return st.fishes.reduce(function (a, f) { return a + (f.rw > 0 && f.until <= now() ? f.rw : 0); }, 0); };
  var readyAt = function (f) { return f.at ? f.at + CFG.cooldownMs : 0; };
  var hungry = function (f) { return now() >= readyAt(f); };
  var happy = function (f) { return now() - Math.max(f.at, f.b || 0) <= CFG.happyMs; };
  var stock = function (id) { return st.feed[id] || 0; };
  var todayN = function (map, id) { return st.day === today() ? (map[id] || 0) : 0; };
  var mmss = function (ms) { var s2 = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s2 / 60); return m + ':' + ('0' + (s2 % 60)).slice(-2); };
  var owned = function (id) { return st.fishes.filter(function (f) { return f.id === id; }).length; };
  var totalFeed = function () { return Object.keys(st.feed).reduce(function (a, k) { return a + (st.feed[k] || 0); }, 0); };

  var hd = function (ti, s) { return '<div class="hd"><i class="cl c1"></i><i class="cl c2"></i><h1>' + esc(ti) + '</h1><p>' + esc(s) + '</p></div>'; };
  var coin = function (n) { return '<span class="price"><i class="cn"></i>' + num(n) + '</span>'; };
  var tg = function (a, id, extra) { return 'data-a="' + a + '"' + (id !== undefined ? ' data-id="' + esc(id) + '"' : '') + (extra || ''); };

  var IC_SND = function () { return Snd.isOn() ? IC.on : IC.off; };

  function taskReady(id) {
    if (id === 'feed') return st.fed >= 3;
    if (id === 'three') return st.fishes.length >= 3;
    if (id === 'inv1') return st.friends >= 1;
    if (id === 'inv3') return st.friends >= 3;
    return false;
  }
  function refLink() {
    return 'https://t.me/' + CFG0.BOT + '/' + CFG0.APP + '?startapp=' + ME.id;
  }

  // ---------- server answers ----------
  function setState(r) {
    st = r.state;
    if (typeof r.now === 'number') offset = r.now - Date.now();
  }

  function buildFish() {
    window.PM_FISH_NAMES = {};
    FISH = CFG.catalog.map(function (c) {
      var a = ASSET[c.id] || ASSET.clown;
      window.PM_FISH_NAMES[c.id] = c.n;
      a.f.forEach(function (u) { var im = new Image(); im.src = u; }); // load all swim frames early
      return { id: c.id, n: c.n, p: c.p, h: a.h, f: a.f, bg: a.bg, s: a.s || 1 };
    });
    FEEDS = CFG.feeds;
  }

  async function login() {
    var r = await Api.post('/api/login', {}, { timeout: 45000, retries: 1 });
    CFG = r.config;
    ME = r.me;
    buildFish();
    setState(r);
  }

  function fatal(title, msg, button) {
    clearInterval(G.t2);
    Pond.unmount();
    $('#bar').innerHTML = '';
    $('#view').innerHTML = '<div class="fatal"><div class="big">🐠</div><h2>' + esc(title) + '</h2><p>' + esc(msg) + '</p>' + button + '</div>';
  }
  function fatalOpenTelegram(msg) {
    fatal(t('opentg'), msg || t('opentgmsg'),
      '<a class="bt y" href="https://t.me/' + esc(CFG0.BOT) + '/' + esc(CFG0.APP) + '">' + esc(t('openbtn')) + '</a>');
  }
  function fatalRetry(msg) {
    fatal(t('conn'), msg, '<button class="bt" data-a="retry">' + esc(t('retry')) + '</button>');
  }

  // send one action to the server, then draw the new state
  async function act(path, body, after) {
    if (G.busy) return;
    G.busy = true;
    document.body.classList.add('busy');
    var stop = false;
    try {
      var r = await Api.post('/api/' + path, body);
      setState(r);
      if (r.message) G.toast(I18N.msg(r.message).replace(/^\+(\d[\d,]*) coins$/, function (m, n) { return t('rew', { n: n }); }).replace(/^\+(\d[\d,]*) POND$/, function (m, n) { return '+' + n + ' $POND'; }));
      if (after) after(r);
    } catch (e) {
      if (e.code === 'no_player') {
        try { await login(); } catch (e2) { /* shown on next tap */ }
      } else if (FATAL_CODES[e.code]) {
        stop = true;
        if (e.code === 'no_telegram' || e.code === 'unauthorized') fatalOpenTelegram(e.message);
        else fatal(t('reopen'), e.message, '');
      } else {
        G.toast(I18N.msg(e.message) || 'Something went wrong');
      }
    } finally {
      G.busy = false;
      document.body.classList.remove('busy');
    }
    if (!stop) draw();
  }

  function copyText(v) {
    try { navigator.clipboard.writeText(v); return; } catch (e) { /* try the old way */ }
    try {
      var ta = document.createElement('textarea');
      ta.value = v; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    } catch (e) { /* ignore */ }
  }

  function markDone(id) {
    CATS.forEach(function (c) { ((G.tl[c] || {}).items || []).forEach(function (x) { if (x.id === id) x.done = true; }); });
  }
  function claimTask(x, extra) {
    act('taskdone', Object.assign({ id: x.id }, extra), function () { markDone(x.id); delete G.tpend[x.id]; Snd.play('coin'); }).then(function () { loadTasks(G.tcat); });
  }
  var TGR_MSG = { none: 'part_none', limit: 'part_limit', unavailable: 'part_unavail', too_early: 'part_early', no_tasks_shown: 'part_early', not_completed: 'part_notdone' };
  function tgrassAnswer(r) {
    G.tgr = r;
    if (r.status !== 'offers' && r.status !== 'not_completed') G.tgr = Object.assign({}, r, { offers: null });
    if (TGR_MSG[r.status]) G.toast(t(TGR_MSG[r.status]));
    draw(true);
  }

  // ---------- button actions (called from data-a="...") ----------
  var G = {
    tab: 'pond', shop: 'fish', sel: '', q: {}, t2: 0, busy: false, adBusy: false, depOpen: false, sig: '',
    tcat: 'daily', tsub: '', tl: {}, tpend: {}, tgr: null, mine: null, order: null, cf: { vt: 'link', pkg: 100, title: '', url: '', channel: '', bot: '' },
    go: function (b) {
      G.tab = b.dataset.id; G.tsub = ''; drawBar(); draw(true);
      if (G.tab === 'task') loadTasks(G.tcat);
    },
    // ----- tasks page -----
    tcatset: function (b) { G.tcat = b.dataset.id; G.tsub = ''; draw(true); var c = G.tl[G.tcat]; if (!c || !c.items || Date.now() - (c.at || 0) > 15000) loadTasks(G.tcat); },
    tkgo: async function (b) {
      var id = b.dataset.id, x = findTask(id);
      if (!x || x.done || G.busy) return;
      var p = G.tpend[id];
      if (x.vt === 'api') {
        if (!p) { G.tpend[id] = { open: 1 }; openLink(x.link); return draw(true); }
        return claimTask(x, {});
      }
      if (!p) {
        var r = await call('taskstart', { id: id });
        if (!r) return;
        G.tpend[id] = { t: r.t, sig: r.sig, at: Date.now(), wait: r.wait };
        openLink(x.link);
        return draw(true);
      }
      var left = Math.ceil((p.at + p.wait * 1000 - Date.now()) / 1000);
      if (left > 0) return G.toast(t('tk_wait', { n: left }));
      claimTask(x, { t: p.t, sig: p.sig });
    },
    tkopen: function () { G.tsub = 'create'; draw(true); loadMine(); },
    tkback: function () { saveForm(); G.tsub = ''; draw(true); loadTasks(G.tcat); },
    tkvt: function (b) { saveForm(); G.cf.vt = b.dataset.id; draw(true); },
    tkpack: function (b) { saveForm(); G.cf.pkg = Number(b.dataset.id); draw(true); },
    tkverify: async function () {
      saveForm();
      var r = await call('tkverify', { channel: G.cf.channel });
      if (!r) return;
      G.cf.bot = chanKey(r.channel);
      G.toast(t('cr_botok'));
      draw(true);
    },
    tkcreate: async function () {
      saveForm();
      var c = G.cf;
      if (!c.title.trim() || (c.vt === 'link' ? !c.url.trim() : !c.channel.trim())) return G.toast(t('cr_fill'));
      var r = await call('tkpkg', { title: c.title, vt: c.vt, url: c.url, channel: c.channel, pkg: c.pkg });
      if (!r) return;
      G.order = r.order;
      draw(true);
    },
    tkwallet: function () {
      var l = G.order && G.order.link;
      if (!l) return;
      try { if (TG && TG.openLink) return TG.openLink(l, { try_instant_view: false }); } catch (e) { /* fall through */ }
      window.location.href = l;
    },
    tkcheck: async function () {
      var r = await call('tkcheck', {});
      if (!r) return;
      if (r.paid) return tkDone();
      G.toast(t('cr_notyet'));
    },
    tkcancel: async function () {
      var r = await call('tkcancel', {});
      if (!r) return;
      if (r.paid) return tkDone();
      G.order = null;
      draw(true);
    },
    tgshow: async function () {
      var r = await call('tgrass', { action: 'offers' });
      if (!r) return;
      tgrassAnswer(r);
    },
    tgcheck: async function () {
      var r = await call('tgrass', { action: 'check' });
      if (!r) return;
      if (r.state) setState(r);
      if (r.status === 'paid') { Snd.play('coin'); G.toast(I18N.msg(r.message).replace(/^\+(\d[\d,]*) coins$/, function (m, n) { return t('rew', { n: n }); })); G.tgr = Object.assign({}, r, { offers: null }); return draw(true); }
      tgrassAnswer(r);
    },
    tgopen: function (b) { var o = G.tgr && G.tgr.offers && G.tgr.offers[Number(b.dataset.id)]; if (o) openLink(o.link); },
    tgru: function () { openLink('https://t.me/setlanguage/ru'); },
    toast: function (m) {
      var d = document.createElement('div');
      d.className = 'toast';
      d.textContent = m;
      $('#app').append(d);
      setTimeout(function () { d.remove(); }, 1900);
    },
    qty: function (b) {
      var id = 'f_' + b.dataset.id;
      G.q[id] = Math.max(1, Math.min(10, (G.q[id] || 1) + Number(b.dataset.d)));
      draw(true);
    },
    shoptab: function (b) { G.shop = b.dataset.id; draw(true); },
    buy: function (b) {
      var f = by(b.dataset.id);
      if (f && st.coins < f.p) return G.toast(t('m_nocoins'));
      act('buy', { id: b.dataset.id, qty: 1 }, function () { Snd.play('coin'); });
    },
    buyfeed: function (b) {
      var id = b.dataset.id, n = G.q['f_' + id] || 1, f = feedBy(id);
      if (st.coins < f.p * n) return G.toast(t('m_nocoins'));
      act('buyfeed', { id: id, qty: n }, function () { G.q['f_' + id] = 1; Snd.play('coin'); });
    },
    adwatch: async function (b) {
      var id = b.dataset.id;
      if (G.busy || G.adBusy) return;
      G.adBusy = true;
      try {
        await Api.post('/api/adstart', { id: id });
        var ok = await Ads.watch();
        G.adBusy = false;
        if (!ok) return G.toast(t('adfail'));
        act('adview', { id: id }, function () { Snd.play('coin'); });
      } catch (e) {
        G.toast(I18N.msg(e.message) || 'Something went wrong');
      }
      G.adBusy = false;
    },
    collect: function () {
      if (!pend()) return G.toast(t('m_nothing'));
      act('collect', {}, function () { Snd.play('coin'); });
    },
    // open the feeding sheet
    feed: function () {
      if (!st.fishes.length) return G.toast(t('empty'));
      if (!G.sel || !feedBy(G.sel)) G.sel = (FEEDS.find(function (f) { return stock(f.id) > 0; }) || FEEDS[0]).id;
      var d = document.createElement('div');
      d.className = 'modal'; d.id = 'fsheet';
      d.setAttribute('data-a', 'shut');
      d.innerHTML = '<div class="sheet" data-a="keep">' + sheetHTML() + '</div>';
      $('#app').append(d);
    },
    pick: function (b) { G.sel = b.dataset.id; refreshSheet(); },
    feedfish: function (b) {
      var i = Number(b.dataset.id), sel = G.sel;
      act('feedfish', { fish: i, id: sel }, function () { Pond.feedFish(i, (FEED_UI[sel] || {}).col); Snd.play('eat'); });
    },
    // gear button: language + sound
    settings: function () {
      var d = document.createElement('div');
      d.className = 'modal'; d.setAttribute('data-a', 'shut');
      var l = I18N.LANGS.find(function (x) { return x[0] === I18N.get(); }) || I18N.LANGS[0];
      d.innerHTML = '<div class="sheet" data-a="keep"><h3>⚙️</h3>' +
        '<button class="bt sm" style="width:100%;margin-bottom:10px" ' + tg('lang') + '>' + IC.globe + ' ' + esc(l[1] || l[2]) + '</button>' +
        '<button class="bt sm c" style="width:100%" ' + tg('snd') + '>' + IC_SND() + ' ' + esc(t('sound')) + '</button>' +
        '<button class="bt sm c" style="width:100%;margin-top:10px" data-a="shut">' + esc(t('close')) + '</button></div>';
      $('#app').append(d);
    },
    news: function () {
      var url = CFG0.NEWS || ('https://t.me/' + CFG0.BOT);
      try { if (window.Telegram.WebApp.openTelegramLink) return window.Telegram.WebApp.openTelegramLink(url); } catch (e) { /* ignore */ }
      window.open(url, '_blank');
    },
    toshop: function () { G.shut(); G.shop = 'feed'; G.go({ dataset: { id: 'fish' } }); },
    withdraw: function () {
      var a = ($('#wa').value || '').trim(), n = Math.floor(Number($('#wn').value));
      if (!a) return G.toast(t('wdaddr'));
      if (!(n >= CFG.minWithdraw)) return G.toast(t('wdmin', { n: pnum(CFG.minWithdraw) }));
      if (n > st.pnd) return G.toast(t('m_nopond'));
      act('withdraw', { address: a, amount: n });
    },
    wall: function () { $('#wn').value = Math.floor(st.pnd); },
    daily: function () { if (st.lastDay !== today()) act('daily', {}, function () { Snd.play('coin'); }); },
    task: function (b) {
      var id = b.dataset.id;
      if (st.done[id]) return;
      if (taskReady(id) || id === 'news') act('task', { id: id }, function () { Snd.play('coin'); });
      else G.go({ dataset: { id: id === 'feed' ? 'pond' : id === 'three' ? 'fish' : 'friends' } });
    },
    promo: function () {
      var v = ($('#pc').value || '').trim();
      if (!v) return G.toast(t('code'));
      act('promo', { code: v }, function () { Snd.play('coin'); });
    },
    copy: function () { copyText(refLink()); G.toast(t('copied')); },
    copyv: function (b) { copyText(b.dataset.v); G.toast(t('copied2')); },
    share: function () {
      var u = 'https://t.me/share/url?url=' + encodeURIComponent(refLink()) + '&text=' + encodeURIComponent(t('sharetext'));
      try { TG && TG.openTelegramLink ? TG.openTelegramLink(u) : window.open(u, '_blank', 'noopener'); } catch (e) { /* ignore */ }
    },
    snd: function (b) {
      var on = Snd.toggle();
      b.innerHTML = IC_SND();
      G.toast(on ? t('sndon') : t('sndoff'));
    },
    lang: function () {
      var d = document.createElement('div');
      d.className = 'modal';
      d.setAttribute('data-a', 'shut');
      d.innerHTML = '<div class="sheet" data-a="keep"><h3>' + esc(t('lang')) + '</h3>' + I18N.LANGS.map(function (l) {
        return '<button class="lg' + (l[0] === I18N.get() ? ' on' : '') + '" ' + tg('setlang', l[0]) + '><b>' + l[2] + '</b>' + esc(l[1]) + '</button>';
      }).join('') + '</div>';
      $('#app').append(d);
    },
    keep: function () { /* tapping inside the sheet does nothing */ },
    shut: function () { var m = $('.modal'); if (m) m.remove(); },
    setlang: function (b) {
      I18N.set(b.dataset.id);
      G.shut();
      drawBar();
      draw(true);
    },
    depbtn: function () { G.depOpen = !G.depOpen; draw(true); },
    checkdep: function () { act('checkdep', {}); },
    retry: function () { boot(); }
  };

  document.addEventListener('pointerdown', function () { Snd.unlock(); }, { once: true });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-a]');
    if (!b || b.disabled) return;
    var a = b.dataset.a;
    if (a !== 'keep' && a !== 'shut' && a !== 'feed' && a !== 'collect' && a !== 'snd') Snd.play('click');
    if (a === 'keep') return;
    if (Object.prototype.hasOwnProperty.call(G, a) && typeof G[a] === 'function') G[a](b);
  });

  // ---------- screens ----------
  var NAV = { pond: 'ui-n_pond.png', fish: 'ui-n_fish.png', task: 'ui-n_task.png', friends: 'ui-n_friends.png', wallet: 'ui-n_wallet.png' };
  // red number on the Tasks icon: daily reward + tasks that can be claimed now
  function taskBadge() {
    var n = st.lastDay === today() ? 0 : 1;
    (CFG.tasks || []).forEach(function (x) { if (!st.done[x.id] && (x.id === 'news' || taskReady(x.id))) n++; });
    return n;
  }
  function drawBar() {
    var b = taskBadge();
    $('#bar').innerHTML = TABS.map(function (x) {
      return '<button class="' + (x[0] === G.tab ? 'on' : '') + '" ' + tg('go', x[0]) + '><span class="ni"><img alt="" src="' + NAV[x[0]] + '">' +
        (x[0] === 'task' && b ? '<i class="bdg">' + b + '</i>' : '') + '</span>' + esc(t(x[2])) + '</button>';
    }).join('');
  }

  function pondV() {
    var hung = st.fishes.filter(hungry).length;
    var pill = function (icon, id, val, label) {
      return '<div class="hp"><img alt="" src="' + icon + '"><span><b id="' + id + '">' + val + '</b><small>' + esc(String(label).toLowerCase()) + '</small></span></div>';
    };
    return '<div class="scene"><div class="sp"><div id="pw" class="pw"></div>' +
      '<button class="hit gear" ' + tg('settings') + ' aria-label="settings"></button>' +
      '<button class="hit tgb" ' + tg('news') + ' aria-label="telegram"></button>' +
      '<div class="hud3">' + pill('ui-i_gold.png', 'hc', num(st.coins), t('gold')) + pill('ui-i_pond.png', 'hp', pnum(st.pnd), '$POND') +
      pill('ui-i_fish.png', 'hf', st.fishes.length + ' / ' + CFG.maxFish, t('fish')) + '</div>' +
      (st.fishes.length ? '' : '<div class="empty">' + esc(t('empty')) + '</div>') +
      '<div class="cb"><button class="fdb" ' + tg('feed') + ' aria-label="feed"><img alt="" src="ui-i_feed.png"><span>' + esc(t('feed')) + '</span></button>' +
      '<div class="hg"><b id="hr">' + hung + '</b><small>' + esc(t('hungry')) + '</small></div>' +
      '<button class="col" ' + tg('collect') + '><span>' + esc(t('collect')) + '</span><em><img alt="" src="ui-i_pond.png"><i id="cp">+' + pnum(pend()) + '</i></em></button></div></div></div>';
  }

  function fishV() {
    var seg = '<div class="seg"><button class="' + (G.shop === 'fish' ? 'on' : '') + '" ' + tg('shoptab', 'fish') + '>🐟 ' + esc(t('fish')) + '</button><button class="' + (G.shop === 'feed' ? 'on' : '') + '" ' + tg('shoptab', 'feed') + '>🌾 ' + esc(t('feedshop')) + '</button></div>';
    var top = '<div class="cd row" style="justify-content:space-between"><div class="row"><i class="cn"></i><span class="big2" style="font-size:32px">' + num(st.coins) + '</span></div><span class="tag">' + esc(t('pondn', { a: st.fishes.length, b: CFG.maxFish })) + '</span></div>';
    var list = G.shop === 'fish' ? FISH.map(function (f) {
      var have = owned(f.id), full = have >= CFG.perType;
      return '<div class="cd"><div class="shop"><div class="tile" style="background:' + f.bg + '"><img alt="" src="' + f.h + '"></div><div style="flex:1"><h3>' + esc(fname(f)) + '</h3>' +
        '<span class="tag">' + esc(t('own2', { a: have, b: CFG.perType })) + '</span><div class="usd">' + usd(f.p) + '</div></div></div>' +
        '<div class="row" style="justify-content:space-between;margin-top:8px">' + coin(f.p) + '<button class="bt sm c" ' + (full ? 'disabled ' : '') + tg('buy', f.id) + '>' + esc(full ? t('maxed') : t('buy')) + '</button></div></div>';
    }).join('') : FEEDS.map(function (f) {
      var u = FEED_UI[f.id] || FEED_UI.normal, q = G.q['f_' + f.id] || 1;
      var bought = todayN(st.bought, f.id), left = f.buyMax - bought;
      var ad = '';
      if (f.ads && CFG.adsOn) {
        var views = todayN(st.ads, f.id), prog = st.day === today() ? (st.adp[f.id] || 0) : 0;
        ad = '<div class="row adr"><span style="flex:1;font-size:13px;color:var(--mute)">' + esc(t('adinfo', { a: prog, b: f.ads, c: views, d: f.adMax })) + '</span><button class="bt sm" ' + (views >= f.adMax ? 'disabled ' : '') + tg('adwatch', f.id) + '>▶ ' + esc(t('watch')) + '</button></div>';
      }
      return '<div class="cd"><div class="shop"><div class="tile ft" style="background:' + u.bg + '">' + IC.food + '<em>' + u.e + '</em></div><div style="flex:1"><h3>' + esc(t('fd_' + f.id)) + '</h3>' +
        '<span class="tag">' + f.min + '–' + f.max + ' $POND</span> <span class="tag" style="background:#fff8">×' + stock(f.id) + '</span>' +
        '<div class="qty"><button ' + tg('qty', f.id, ' data-d="-1"') + '>−</button><span>×' + q + '</span><button ' + tg('qty', f.id, ' data-d="1"') + '>+</button></div></div></div>' +
        '<div class="row" style="justify-content:space-between;margin-top:4px">' + coin(f.p * q) + '<button class="bt sm c" ' + (left < q ? 'disabled ' : '') + tg('buyfeed', f.id) + '>' + esc(t('buy')) + '</button></div>' +
        '<div style="color:var(--mute);font-size:13px;margin-top:6px">' + esc(t('boughtd', { a: bought, b: f.buyMax })) + (f.ads ? '' : ' · ' + esc(t('noads'))) + '</div>' + ad + '</div>';
    }).join('');
    return '<div class="pg">' + hd(t('shop'), t('shopsub')) + '<div class="bd">' + top + seg + list + '</div></div>';
  }

  // the feeding sheet: choose a feed, then tap a hungry fish
  function sheetHTML() {
    var sel = feedBy(G.sel);
    var chips = FEEDS.map(function (f) {
      var u = FEED_UI[f.id] || FEED_UI.normal;
      return '<button class="chip' + (f.id === G.sel ? ' on' : '') + (stock(f.id) ? '' : ' zero') + '" ' + tg('pick', f.id) + ' style="--c:' + u.bg + '"><em>' + u.e + '</em><b>' + stock(f.id) + '</b></button>';
    }).join('');
    var nowT = now();
    var rows = st.fishes.map(function (fi, i) {
      var f = by(fi.id), stt, can = false;
      if (fi.until > nowT) stt = '⏳ ' + t('eating') + ' ' + mmss(fi.until - nowT);
      else if (!hungry(fi)) stt = '⏱ ' + t('nextin') + ' ' + mmss(readyAt(fi) - nowT);
      else { stt = '✅ ' + t('ready'); can = true; }
      var ok = can && stock(G.sel) > 0;
      return '<div class="fr"><div class="tile s" style="background:' + f.bg + '"><img alt="" src="' + f.h + '"></div><div style="flex:1;min-width:0"><b>' + esc(fname(f)) + ' ' + (happy(fi) ? '😊' : '😟') + '</b><small>' + esc(stt) + '</small></div>' +
        '<button class="bt sm' + (ok ? '' : ' c') + '" ' + (ok ? '' : 'disabled ') + tg('feedfish', i) + '>' + esc(t('feed')) + '</button></div>';
    }).join('');
    return '<h3>' + esc(t('feedt')) + '</h3><div class="chips">' + chips + '</div>' +
      '<div class="fhint">' + esc(t('fd_' + G.sel)) + ' · ' + sel.min + '–' + sel.max + ' $POND' + (stock(G.sel) ? '' : ' · <a data-a="toshop">' + esc(t('getfeed')) + '</a>') + '</div>' +
      '<div class="flist">' + rows + '</div>' +
      '<button class="bt sm c" style="width:100%;margin-top:8px" data-a="shut">' + esc(t('close')) + '</button>';
  }
  function refreshSheet() {
    var m = $('#fsheet'); if (!m) return;
    var sh = m.firstChild, sc = sh.querySelector('.flist'), top = sc ? sc.scrollTop : 0;
    sh.innerHTML = sheetHTML();
    sc = sh.querySelector('.flist'); if (sc) sc.scrollTop = top;
  }

  // ================= TASKS PAGE =================
  // Create Task button on top, then 4 categories: Daily / Exclusive / Partner / Earn.
  var CAT_ICON = { daily: '📅', exclusive: '⭐', partner: '🤝', earn: '💰' };
  var CAT_KEY = { daily: 'c_daily', exclusive: 'c_excl', partner: 'c_part', earn: 'c_earn' };
  var CATS = ['daily', 'exclusive', 'partner', 'earn'];

  function openLink(url) {
    try {
      if (/^https?:\/\/t\.me\//i.test(url) && TG && TG.openTelegramLink) return TG.openTelegramLink(url);
      if (TG && TG.openLink) return TG.openLink(url);
    } catch (e) { /* use the browser */ }
    window.open(url, '_blank', 'noopener');
  }
  // one request that is NOT a game action (no state change expected): shows errors as a toast
  async function call(path, body) {
    if (G.busy) return null;
    G.busy = true;
    document.body.classList.add('busy');
    try {
      var r = await Api.post('/api/' + path, body || {});
      if (typeof r.now === 'number') offset = r.now - Date.now();
      return r;
    } catch (e) {
      if (e.code === 'no_telegram' || e.code === 'unauthorized') fatalOpenTelegram(e.message);
      else if (FATAL_CODES[e.code]) fatal(t('reopen'), e.message, '');
      else G.toast(I18N.msg(e.message) || 'Something went wrong');
      return null;
    } finally {
      G.busy = false;
      document.body.classList.remove('busy');
    }
  }
  async function loadTasks(cat) {
    cat = cat || G.tcat;
    var c = G.tl[cat] = G.tl[cat] || {};
    if (c.loading) return;
    c.loading = true;
    try {
      var r = await Api.post('/api/tasks', { cat: cat });
      c.items = r.tasks || [];
      c.err = false;
    } catch (e) {
      c.items = c.items || [];
      c.err = true;
    }
    c.loading = false;
    c.at = Date.now();
    var ae = document.activeElement;
    if (G.tab === 'task' && G.tcat === cat && !G.tsub && !(ae && ae.tagName === 'INPUT' && ae.value)) draw(true);
  }
  function findTask(id) {
    for (var i = 0; i < CATS.length; i++) {
      var l = (G.tl[CATS[i]] || {}).items || [];
      for (var j = 0; j < l.length; j++) if (l[j].id === id) return l[j];
    }
    return null;
  }

  function taskRow(x, cat) {
    var p = G.tpend[x.id], btn;
    if (x.done) btn = '<button class="bt sm c w" disabled>' + esc(t('done')) + '</button>';
    else if (x.vt === 'api') btn = '<button class="bt sm w' + (p ? ' c' : '') + '" ' + tg('tkgo', x.id) + '>' + esc(p ? t('tk_check') : t('tk_join')) + '</button>';
    else if (!p) btn = '<button class="bt sm w" ' + tg('tkgo', x.id) + '>' + esc(t('go')) + '</button>';
    else {
      var until = p.at + p.wait * 1000, left = Math.ceil((until - Date.now()) / 1000);
      btn = left > 0
        ? '<button class="bt sm w c wt" data-until="' + until + '" ' + tg('tkgo', x.id) + '>' + esc(t('tk_wait', { n: left })) + '</button>'
        : '<button class="bt sm w y" ' + tg('tkgo', x.id) + '>' + esc(t('claim')) + '</button>';
    }
    return '<div class="tk"><div class="ic">' + (x.vt === 'api' ? '📣' : CAT_ICON[cat] || '⭐') + '</div><div class="tx"><b>' + esc(x.title) + (x.mine ? '<span class="tag">' + esc(t('tk_mine')) + '</span>' : '') + '</b><small>' + esc(t('rew', { n: x.reward })) + (x.daily && cat !== 'daily' ? ' · ↻' : '') + '</small></div>' + btn + '</div>';
  }
  function taskList(cat) {
    var c = G.tl[cat];
    if (!c || (!c.items && c.loading)) return '<div class="cd note" style="text-align:center">' + esc(t('tk_load')) + '</div>';
    if (!c.items || !c.items.length) return cat === 'daily' ? '' : '<div class="cd note" style="text-align:center">' + esc(t('tk_none')) + '</div>';
    return '<div class="cd">' + c.items.map(function (x) { return taskRow(x, cat); }).join('') + '</div>';
  }

  function dailyV() {
    var R = CFG.daily, ok = st.lastDay === today();
    return '<div class="cd promo"><b style="font:400 24px var(--hf)">' + esc(t('promo')) + '</b><div style="font-size:14px;opacity:.9;margin:2px 0 10px">' + esc(t('promosub')) + '</div><div class="row"><input id="pc" maxlength="32" autocomplete="off" autocapitalize="characters" placeholder="' + esc(t('code')) + '"><button class="bt sm" ' + tg('promo') + '>' + esc(t('claim')) + '</button></div></div>' +
      '<div class="cd"><div class="row" style="justify-content:space-between"><div><b style="font:400 26px var(--hf)">' + esc(t('dlogin')) + '</b><div style="color:var(--mute);font-size:14px">' + esc(ok ? t('claimed') : t('claimnow')) + '</div></div><button class="bt sm" ' + (ok ? 'disabled' : '') + ' ' + tg('daily') + '>' + (ok ? '✓' : esc(t('claim'))) + '</button></div>' +
      '<div class="days">' + R.map(function (r, i) { return '<div class="dy ' + (i < st.streak ? 'on' : i === 6 ? 'l' : '') + '">' + esc(t('day', { n: i + 1 })) + '<b>' + (i < st.streak ? '✓' : r) + '</b></div>'; }).join('') + '</div></div>' +
      '<div class="cd">' + CFG.tasks.map(function (k) {
        var done = st.done[k.id];
        return '<div class="tk"><div class="ic">' + (TASK_ICON[k.id] || '⭐') + '</div><span>' + esc(t('t_' + k.id)) + '<br><small>' + esc(t('rew', { n: k.reward })) + '</small></span><button class="bt sm c" ' + (done ? 'disabled' : '') + ' ' + tg('task', k.id) + '>' + esc(done ? t('done') : taskReady(k.id) ? t('claim') : t('go')) + '</button></div>';
      }).join('') + '</div>' + taskList('daily');
  }

  function partnerV() {
    var c = CFG.tk && CFG.tk.tgrass, h = '';
    if (c) {
      var g = G.tgr || {};
      h += '<div class="cd"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><b style="font:400 22px var(--hf)">⭐ ' + esc(t('part_t')) + '</b><div class="note" style="margin:2px 0 8px">' + esc(t('part_sub', { a: c.min, b: c.max })) + '</div></div>' + (g.limit ? '<span class="tag">' + esc(t('part_used', { u: g.used, l: g.limit })) + '</span>' : '') + '</div>';
      if (g.offers && g.offers.length) {
        h += g.offers.map(function (o, i) { return '<div class="ofr"><span>' + (o.type === 'channel' ? '📣 ' : '🤖 ') + esc(o.title || o.link.replace(/^https?:\/\//, '')) + '</span><button class="bt sm c" ' + tg('tgopen', i) + '>' + esc(t('part_open')) + '</button></div>'; }).join('') +
          '<button class="bt sm y" style="width:100%;margin-top:10px" ' + tg('tgcheck') + '>' + esc(t('tk_check')) + '</button>';
      } else h += '<button class="bt sm y" style="width:100%" ' + tg('tgshow') + '>' + esc(t('part_start')) + '</button>';
      if (g.ru === false) h += '<div class="note" style="margin:10px 0 6px">' + esc(t('part_ru')) + '</div><button class="bt sm c" style="width:100%" ' + tg('tgru') + '>' + esc(t('part_ruBtn')) + '</button>';
      h += '</div>';
    }
    return h + taskList('partner');
  }

  function earnV() {
    return '<div class="note">' + esc(t('earn_sub')) + '</div>' + taskList('earn') +
      (CFG.adsOn ? '<div class="cd"><div class="tk"><div class="ic">🎬</div><div class="tx"><b>' + esc(t('earn_ads')) + '</b><small>' + esc(t('earn_ads2')) + '</small></div><button class="bt sm w" ' + tg('toshop') + '>' + esc(t('go')) + '</button></div></div>' : '');
  }

  function taskV() {
    if (G.tsub === 'create') return createV();
    var body = G.tcat === 'daily' ? dailyV() : G.tcat === 'partner' ? partnerV() : G.tcat === 'earn' ? earnV() : taskList('exclusive');
    return '<div class="pg">' + hd(t('tktitle'), t('dsub')) + '<div class="bd">' +
      '<button class="mk" ' + tg('tkopen') + '><span class="mi">➕</span><span><b>' + esc(t('mk')) + '</b><small>' + esc(t('mksub')) + '</small></span></button>' +
      '<div class="ctabs">' + CATS.map(function (c) { return '<button class="ct' + (c === G.tcat ? ' on' : '') + '" ' + tg('tcatset', c) + '><i>' + CAT_ICON[c] + '</i>' + esc(t(CAT_KEY[c])) + '</button>'; }).join('') + '</div>' +
      body + '</div></div>';
  }

  // ----- Create Task -----
  function saveForm() {
    var a = $('#ctt'), b = $('#ctu'), c = $('#ctc');
    if (a) G.cf.title = a.value;
    if (b) G.cf.url = b.value;
    if (c) G.cf.channel = c.value;
  }
  var chanKey = function (v) { return String(v || '').trim().replace(/^@/, '').replace(/^https?:\/\/t\.me\//i, '').toLowerCase(); };

  function formV() {
    var c = G.cf, tk = CFG.tk || {}, ok = c.vt === 'api' && c.bot && c.bot === chanKey(c.channel);
    if (!tk.create) return '<div class="cd note" style="text-align:center">' + esc(t('part_unavail')) + '</div>';
    return '<div class="cd"><span class="lab">' + esc(t('cr_name')) + '</span><input id="ctt" class="inp" maxlength="60" value="' + esc(c.title) + '">' +
      '<span class="lab">' + esc(t('cr_type')) + '</span><div class="seg"><button class="' + (c.vt === 'link' ? 'on' : '') + '" ' + tg('tkvt', 'link') + '>🔗 ' + esc(t('cr_link')) + '</button><button class="' + (c.vt === 'api' ? 'on' : '') + '" ' + tg('tkvt', 'api') + '>📣 ' + esc(t('cr_chan')) + '</button></div>' +
      (c.vt === 'link'
        ? '<input id="ctu" class="inp" inputmode="url" autocapitalize="off" placeholder="' + esc(t('cr_url')) + '" value="' + esc(c.url) + '">'
        : '<input id="ctc" class="inp" autocapitalize="off" placeholder="' + esc(t('cr_chinp')) + '" value="' + esc(c.channel) + '"><div class="note" style="margin:8px 0 6px">' + esc(t('cr_bot')) + '</div><button class="bt sm' + (ok ? '' : ' c') + '" ' + tg('tkverify') + '>' + esc(ok ? t('cr_botok') : t('cr_verify')) + '</button>') +
      '<span class="lab">' + esc(t('cr_pack')) + '</span>' +
      tk.packs.map(function (p) { return '<button class="pk' + (c.pkg === p.count ? ' on' : '') + '" ' + tg('tkpack', p.count) + '><span>' + esc(t('cr_users', { n: num(p.count) })) + '</span><b>' + esc(t('cr_ton', { n: p.ton })) + '</b></button>'; }).join('') +
      '<div class="note" style="margin:6px 0 10px">' + esc(t('cr_each', { n: tk.reward })) + '</div>' +
      '<button class="bt y" style="width:100%" ' + tg('tkcreate') + '>' + esc(t('cr_go')) + '</button></div>';
  }
  function copyRow(v, shown) { return '<div class="cp"><span>' + esc(shown || v) + '</span><button class="bt sm c" ' + tg('copyv', undefined, ' data-v="' + esc(v) + '"') + '>⧉</button></div>'; }
  function payV() {
    var o = G.order, ton = String(o.nano / 1e9);
    return '<div class="cd"><b style="font:400 22px var(--hf)">' + esc(o.title) + '</b><div class="note">' + esc(t('cr_users', { n: num(o.count) })) + '</div>' +
      '<span class="lab">' + esc(t('cr_pay')) + '</span>' + copyRow(ton, ton + ' TON') +
      '<span class="lab">' + esc(t('cr_addr')) + '</span>' + copyRow(o.address) +
      '<span class="lab">' + esc(t('cr_memo')) + '</span>' + copyRow(o.memo) +
      '<div class="cd warn" style="margin:8px 0">' + esc(t('cr_warn')) + '</div>' +
      '<button class="bt" style="width:100%;margin-bottom:8px" ' + tg('tkwallet') + '>' + esc(t('cr_wallet')) + '</button>' +
      '<button class="bt y" style="width:100%;margin-bottom:8px" ' + tg('tkcheck') + '>' + esc(t('cr_paid')) + '</button>' +
      '<button class="bt sm c" style="width:100%" ' + tg('tkcancel') + '>' + esc(t('cr_cancel')) + '</button></div>';
  }
  function myV() {
    var m = G.mine && G.mine.mine;
    if (!m) return '';
    return '<b style="font:400 22px var(--hf)">' + esc(t('cr_my')) + '</b><div class="cd" style="margin-top:8px">' + (m.length ? m.map(function (x) {
      var pc = x.max ? Math.min(100, Math.round(100 * x.done / x.max)) : 0;
      return '<div class="tk"><div class="ic">' + (x.vt === 'api' ? '📣' : '🔗') + '</div><div class="tx"><b>' + esc(x.title) + '</b><small>' + esc(t('cr_prog', { a: num(x.done), b: num(x.max) })) + (x.on ? '' : ' · ' + esc(t('cr_ended'))) + '</small><div class="prog"><i style="width:' + pc + '%"></i></div></div></div>';
    }).join('') : '<div class="note" style="text-align:center;margin:0">' + esc(t('cr_none')) + '</div>') + '</div>';
  }
  function createV() {
    return '<div class="pg">' + hd(t('cr_title'), t('cr_sub')) + '<div class="bd"><button class="bt sm c" style="margin-bottom:10px" ' + tg('tkback') + '>← ' + esc(t('cr_back')) + '</button>' +
      (G.order ? payV() : formV()) + myV() + '</div></div>';
  }
  async function loadMine() {
    try {
      var r = await Api.post('/api/tkmine', {});
      G.mine = r;
      G.order = r.order;
      if (G.tab === 'task' && G.tsub === 'create') draw(true);
    } catch (e) { /* the form still works */ }
  }
  function tkDone() {
    G.order = null; G.tl = {}; G.cf.title = ''; G.cf.url = ''; G.cf.channel = ''; G.cf.bot = '';
    Snd.play('coin');
    G.toast(t('cr_ok'));
    loadMine();
  }

  function friendsV() {
    return '<div class="pg">' + hd(t('ftitle'), t('fsub')) + '<div class="bd"><div class="ghost">🎁<img alt="" src="' + S.ch + '">🎁</div>' +
      '<div class="cd"><div style="color:var(--mute)">' + esc(t('link')) + '</div><div class="lnk">' + esc(refLink()) + '</div><div class="row"><button class="bt sm" ' + tg('copy') + '>' + esc(t('copy')) + '</button></div></div>' +
      '<div class="row"><div class="cd" style="flex:1"><b class="big2" style="font-size:30px;display:block">' + CFG.referral.coins + '</b>' + esc(t('cpf')) + '</div><div class="cd" style="flex:1"><b class="big2" style="font-size:30px;display:block">+1</b>' + esc(t('free')) + '</div></div>' +
      (CFG.referral.pct ? '<div class="cd">💰 ' + esc(t('rcom', { p: CFG.referral.pct })) + '</div>' : '') +
      '<button class="bt y" style="width:100%;margin-bottom:12px" ' + tg('share') + '>' + esc(t('share')) + '</button>' +
      '<div class="cd"><div class="st"><span>' + esc(t('refs')) + '</span><b>' + st.friends + '</b></div><div class="st" style="border:0"><span>' + esc(t('earned')) + '</span><b>' + num(st.refEarn || 0) + '</b></div></div></div></div>';
  }

  function depositV() {
    var d = CFG.deposit;
    if (!d) return '<div class="cd" style="text-align:center;color:var(--mute)">' + esc(t('depsoon')) + '</div>';
    var memo = 'pm' + ME.id;
    return '<div class="cd dep"><b style="font:400 24px var(--hf)">' + esc(t('dep')) + ' · TON</b><div style="color:var(--mute);font-size:14px;margin-bottom:8px">' + esc(t('depsub')) + '</div>' +
      '<div class="lab">' + esc(t('depaddr')) + '</div><div class="cp"><span>' + esc(d.address) + '</span><button class="bt sm" ' + tg('copyv', undefined, ' data-v="' + esc(d.address) + '"') + '>⧉</button></div>' +
      '<div class="lab">' + esc(t('depmemo')) + '</div><div class="cp"><span>' + esc(memo) + '</span><button class="bt sm" ' + tg('copyv', undefined, ' data-v="' + esc(memo) + '"') + '>⧉</button></div>' +
      '<div class="warn">⚠ ' + esc(t('depwarn')) + '</div>' +
      '<div class="row" style="justify-content:space-between;margin:8px 0"><span class="tag">' + esc(t('deprate', { n: num(d.rate) })) + '</span></div>' +
      '<button class="bt y" style="width:100%" ' + tg('checkdep') + '>' + esc(t('depcheck')) + '</button></div>';
  }

  function walletV() {
    var n = st.fishes.length, ton = st.pnd / CFG.pondPerTon;
    var wd = st.wd.slice(0, 5).map(function (w) {
      return '<div class="st"><span>' + pnum(w.amt) + ' $POND<br><small style="color:var(--mute)">' + esc(w.addr.slice(0, 6) + '…' + w.addr.slice(-4)) + ' · ' + new Date(w.t).toLocaleDateString() + '</small></span><b style="color:' + (w.st === 'paid' ? '#2a8a2a' : w.st === 'rejected' ? '#d33' : 'var(--gold)') + '">' + esc(t('wd_' + w.st)) + '</b></div>';
    }).join('');
    var deph = (st.deps || []).slice(0, 5).map(function (x) {
      return '<div class="st"><span>' + new Date(x.t).toLocaleDateString() + '<br><small style="color:var(--mute)">' + x.ton + ' TON</small></span><b style="color:var(--gold)">+' + num(x.gold) + '</b></div>';
    }).join('');
    return '<div class="pg">' + hd(t('wtitle'), t('wsub')) + '<div class="bd">' +
      (st.locked ? '<div class="cd warn" style="margin-bottom:10px">' + esc(t('lockedb')) + '</div>' : '') +
      (CFG.withdrawOn === false ? '<div class="cd warn" style="margin-bottom:10px">' + esc(t('m_wdpaused')) + '</div>' : '') +
      '<div class="row"><div class="cd g" style="flex:1;text-align:center">' + esc(t('gold')) + '<div class="big2" style="color:#fff;font-size:30px"><i class="cn" style="width:24px;height:24px;display:inline-block;vertical-align:-3px"></i> ' + num(st.coins) + '</div><small>' + usd(st.coins) + '</small></div>' +
      '<div class="cd g pg2" style="flex:1;text-align:center">$POND<div class="big2" style="color:#fff;font-size:30px"><i class="cn pn" style="width:24px;height:24px;display:inline-block;vertical-align:-3px"></i> ' + pnum(st.pnd) + '</div><small>≈ ' + ton.toFixed(4) + ' TON</small></div></div>' +
      '<div class="cd"><b style="font:400 24px var(--hf)">' + esc(t('wdtitle')) + '</b><div style="color:var(--mute);font-size:13px;margin:2px 0 8px">' + esc(t('wdsub', { a: pnum(CFG.minWithdraw), b: pnum(CFG.pondPerTon) })) + '</div>' +
      '<input id="wa" class="inp" maxlength="70" autocomplete="off" placeholder="' + esc(t('wdaddr')) + '">' +
      '<div class="row" style="margin-top:8px"><input id="wn" class="inp" type="number" inputmode="numeric" min="' + CFG.minWithdraw + '" placeholder="' + esc(t('wdamt')) + '"><button class="bt sm c" ' + tg('wall') + '>MAX</button></div>' +
      '<button class="bt y" style="width:100%;margin-top:10px" ' + tg('withdraw') + '>' + esc(t('wdbtn')) + '</button>' + (wd ? '<div style="margin-top:10px">' + wd + '</div>' : '') + '</div>' +
      '<button class="bt" style="width:100%;margin-bottom:12px" ' + tg('depbtn') + '>' + esc(t('dep')) + '</button>' +
      (G.depOpen ? depositV() + (deph ? '<div class="cd"><b>' + esc(t('deph')) + '</b>' + deph + '</div>' : '') : '') +
      '<div class="cd"><div class="st"><span>' + esc(t('owned2')) + '</span><b>' + n + '/' + CFG.maxFish + '</b></div><div class="st" style="border:0"><span>' + esc(t('fr')) + '</span><b>' + st.friends + '</b></div></div>' +
      '<b style="font:400 24px var(--hf)">' + esc(t('hist')) + '</b><div class="cd" style="margin-top:8px">' +
      st.log.slice(0, 15).map(function (h) {
        var isP = h.c === 'p';
        return '<div class="st"><span>' + esc(I18N.label(h.l)) + '<br><small style="color:var(--mute)">' + new Date(h.t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '</small></span><b style="color:' + (h.a < 0 ? '#d33' : 'var(--gold)') + '">' + (h.a > 0 ? '+' : '') + (isP ? pnum(h.a) + ' $POND' : num(h.a)) + '</b></div>';
      }).join('') + '</div></div></div>';
  }

  function tick() {
    var wb = document.querySelectorAll('[data-until]');
    for (var i = 0; i < wb.length; i++) {
      var left = Math.ceil((Number(wb[i].dataset.until) - Date.now()) / 1000);
      if (left > 0) wb[i].textContent = t('tk_wait', { n: left });
      else { wb[i].textContent = t('claim'); wb[i].classList.remove('c', 'wt'); wb[i].classList.add('y'); wb[i].removeAttribute('data-until'); }
    }
    var c = $('#cp'); if (c) c.textContent = '+' + pnum(pend());
    var r = $('#hr'); if (r) r.textContent = st.fishes.filter(hungry).length;
    refreshSheet();
  }
  function refreshHud() {
    var a = $('#hc'), b = $('#hf'), p = $('#hp');
    if (a) a.textContent = num(st.coins);
    if (p) p.textContent = pnum(st.pnd);
    if (b) b.textContent = st.fishes.length + ' / ' + CFG.maxFish;
    tick();
  }

  function draw(force) {
    clearInterval(G.t2);
    if (!st) return;
    var sig = st.fishes.map(function (f) { return f.id; }).join(',');
    // the pond keeps swimming: when only numbers changed, just update the numbers
    if (!force && G.tab === 'pond' && Pond.active() && $('#pw') && sig === G.sig) {
      refreshHud();
      G.t2 = setInterval(tick, 1000);
      return;
    }
    Pond.unmount();
    var view = { pond: pondV, fish: fishV, task: taskV, friends: friendsV, wallet: walletV }[G.tab];
    $('#view').innerHTML = view();
    if (G.tab !== 'pond') {
      if (G.tab === 'task' && $('#view [data-until]')) G.t2 = setInterval(tick, 1000); // countdown on "Wait 8s" buttons
      return;
    }
    G.sig = sig;
    Pond.mount($('#pw'), st.fishes.map(function (fi) { var f = by(fi.id); return { id: fi.id, f: f.f, s: f.s }; }), { photo: true });
    if (window.Water) Water.attach($('#pw').parentNode);
    G.t2 = setInterval(tick, 1000);
  }

  var LOAD_HTML = document.getElementById('view').innerHTML; // loading screen from index.html

  async function boot() {
    if (!$('#view .load')) $('#view').innerHTML = LOAD_HTML;
    $('#view .load span').textContent = t('loading');
    if (!Api.hasTelegram()) return fatalOpenTelegram();
    try {
      await login();
    } catch (e) {
      if (e.code === 'no_telegram' || e.code === 'unauthorized') return fatalOpenTelegram(e.message);
      if (e.code === 'expired' || e.code === 'banned') return fatal(t('reopen'), e.message, '');
      return fatalRetry(e.message);
    }
    drawBar();
    draw(true);
  }

  // when the player comes back to the game, refresh from the server (other device, referrals...)
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (st && !G.busy && Date.now() - hiddenAt > 30000) {
      login().then(function () { draw(); }).catch(function () { /* keep playing with what we have */ });
    }
  });

  boot();
})();
