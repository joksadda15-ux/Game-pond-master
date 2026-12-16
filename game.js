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

  var rate = function () { return st.pond.reduce(function (a, id) { var f = by(id); return a + (f ? f.i : 0); }, 0); };
  var cap = function () { return rate() * CFG.capHours; };
  var pend = function () { return Math.min(cap(), Math.floor(rate() * Math.max(0, now() - st.last) / 3600000)); };

  var hd = function (ti, s) { return '<div class="hd"><i class="cl c1"></i><i class="cl c2"></i><h1>' + esc(ti) + '</h1><p>' + esc(s) + '</p></div>'; };
  var coin = function (n) { return '<span class="price"><i class="cn"></i>' + num(n) + '</span>'; };
  var tg = function (a, id, extra) { return 'data-a="' + a + '"' + (id !== undefined ? ' data-id="' + esc(id) + '"' : '') + (extra || ''); };

  var IC_SND = function () { return Snd.isOn() ? IC.on : IC.off; };

  function taskReady(id) {
    if (id === 'feed') return st.fed >= 3;
    if (id === 'three') return st.pond.length >= 3;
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
      return { id: c.id, n: c.n, p: c.p, i: c.i, h: a.h, f: a.f, bg: a.bg, s: a.s || 1 };
    });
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
      if (r.message) G.toast(I18N.msg(r.message).replace(/^\+(\d[\d,]*) coins$/, function (m, n) { return t('rew', { n: n }); }));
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

  // ---------- button actions (called from data-a="...") ----------
  var G = {
    tab: 'pond', q: {}, t2: 0, busy: false, feedAt: 0, depOpen: false, sig: '',
    go: function (b) { G.tab = b.dataset.id; drawBar(); draw(true); },
    toast: function (m) {
      var d = document.createElement('div');
      d.className = 'toast';
      d.textContent = m;
      $('#app').append(d);
      setTimeout(function () { d.remove(); }, 1900);
    },
    qty: function (b) {
      var id = b.dataset.id;
      G.q[id] = Math.max(1, Math.min(10, (G.q[id] || 1) + Number(b.dataset.d)));
      draw(true);
    },
    buy: function (b) {
      var id = b.dataset.id, n = G.q[id] || 1;
      var f = by(id);
      if (f && st.coins < f.p * n) return G.toast(t('m_nocoins'));
      act('buy', { id: id, qty: n }, function () { G.q[id] = 1; Snd.play('coin'); });
    },
    put: function (b) { act('put', { id: b.dataset.id }); },
    out: function (b) {
      var i = st.pond.indexOf(b.dataset.id);
      act('out', { id: b.dataset.id }, function () { if (i >= 0) Pond.drop(i); });
    },
    collect: function () {
      if (!pend()) return G.toast(t('m_nothing'));
      act('collect', {}, function () { Snd.play('coin'); });
    },
    // throw food in the pond; the server only counts it for the "feed 3 times" task
    feed: function () {
      if (!st.pond.length) return G.toast(t('empty'));
      if (Date.now() - G.feedAt < 1200) return;
      if (!Pond.feed()) return;
      G.feedAt = Date.now();
      if (st.fed < 3) {
        Api.post('/api/feed', {}).then(function (r) { setState(r); }).catch(function () { /* the pond still works offline */ });
      }
    },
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
  function drawBar() {
    $('#bar').innerHTML = TABS.map(function (x) {
      return '<button class="' + (x[0] === G.tab ? 'on' : '') + '" ' + tg('go', x[0]) + '><b>' + x[1] + '</b>' + esc(t(x[2])) + '</button>';
    }).join('');
  }

  function pondV() {
    var l = I18N.LANGS.find(function (x) { return x[0] === I18N.get(); }) || I18N.LANGS[0];
    return '<div class="scene"><div id="pw" class="pw"></div>' +
      '<div class="hud">' +
      '<div class="pill me"><span class="avs"><img alt="" src="' + S.ch + '"></span><span><b>' + esc((ME.name || 'Guest').slice(0, 12)) + '</b><small>@' + esc(ME.username || 'guest') + '</small></span></div>' +
      '<button class="rb" ' + tg('lang') + ' aria-label="language">' + IC.globe + '<small>' + l[2] + '</small></button>' +
      '<button class="rb" ' + tg('snd') + ' aria-label="sound">' + IC_SND() + '</button>' +
      '</div>' +
      '<div class="hud2">' +
      '<div class="pill"><i class="cn"></i><span><b id="hc">' + num(st.coins) + '</b><small>' + esc(t('coins')) + '</small></span></div>' +
      '<div class="pill"><span style="font-size:26px">🐟</span><span><b id="hf">' + st.pond.length + ' / ' + CFG.maxPond + '</b><small>' + esc(t('inpond')) + '</small></span></div>' +
      '</div>' +
      (st.pond.length ? '' : '<div class="empty">' + esc(t('empty')) + '</div>') +
      '<div class="cbar"><button class="fd" ' + tg('feed') + ' aria-label="feed">' + IC.food + '<span>' + esc(t('feed')) + '</span></button>' +
      '<div class="inf"><b id="hr">' + rate() + '</b><small>' + esc(t('perh')) + '</small></div>' +
      '<button class="bt big y" ' + tg('collect') + '>' + esc(t('collect')) + '<small id="cp">' + pend() + ' / ' + cap() + '</small></button></div></div>';
  }

  function fishV() {
    return '<div class="pg">' + hd(t('shop'), t('shopsub')) + '<div class="bd"><div class="cd row" style="justify-content:space-between"><div class="row"><i class="cn"></i><span class="big2" style="font-size:32px">' + num(st.coins) + '</span></div><span class="tag">' + esc(t('pondn', { a: st.pond.length, b: CFG.maxPond })) + '</span></div>' +
      FISH.map(function (f) {
        var q = G.q[f.id] || 1;
        return '<div class="cd"><div class="shop"><div class="tile" style="background:' + f.bg + '"><img alt="" src="' + f.h + '"></div><div style="flex:1"><h3>' + esc(fname(f)) + '</h3><span class="tag">' + esc(t('each', { n: f.i })) + '</span>' +
          '<div class="qty"><button ' + tg('qty', f.id, ' data-d="-1"') + '>−</button><span>×' + q + '</span><button ' + tg('qty', f.id, ' data-d="1"') + '>+</button></div></div></div>' +
          '<div class="row" style="justify-content:space-between;margin-top:8px">' + coin(f.p * q) + '<button class="bt sm c" ' + tg('buy', f.id) + '>' + esc(t('buy')) + '</button></div>' +
          '<div class="row" style="margin-top:8px;color:var(--mute);font-size:14px"><span style="flex:1">' + esc(t('owned', { a: st.inv[f.id] || 0, b: st.pond.filter(function (x) { return x === f.id; }).length })) + '</span><button class="bt sm" ' + tg('put', f.id) + '>' + esc(t('addp')) + '</button><button class="bt sm y" ' + tg('out', f.id) + '>' + esc(t('remp')) + '</button></div></div>';
      }).join('') + '</div></div>';
  }

  function taskV() {
    var R = CFG.daily, ok = st.lastDay === today();
    return '<div class="pg">' + hd(t('dtitle'), t('dsub')) + '<div class="bd">' +
      '<div class="cd promo"><b style="font:400 24px var(--hf)">' + esc(t('promo')) + '</b><div style="font-size:14px;opacity:.9;margin:2px 0 10px">' + esc(t('promosub')) + '</div><div class="row"><input id="pc" maxlength="32" autocomplete="off" autocapitalize="characters" placeholder="' + esc(t('code')) + '"><button class="bt sm" ' + tg('promo') + '>' + esc(t('claim')) + '</button></div></div>' +
      '<div class="cd"><div class="row" style="justify-content:space-between"><div><b style="font:400 26px var(--hf)">' + esc(t('dlogin')) + '</b><div style="color:var(--mute);font-size:14px">' + esc(ok ? t('claimed') : t('claimnow')) + '</div></div><button class="bt sm" ' + (ok ? 'disabled' : '') + ' ' + tg('daily') + '>' + (ok ? '✓' : esc(t('claim'))) + '</button></div>' +
      '<div class="days">' + R.map(function (r, i) { return '<div class="dy ' + (i < st.streak ? 'on' : i === 6 ? 'l' : '') + '">' + esc(t('day', { n: i + 1 })) + '<b>' + (i < st.streak ? '✓' : r) + '</b></div>'; }).join('') + '</div></div>' +
      '<div class="cd">' + CFG.tasks.map(function (k) {
        var done = st.done[k.id];
        return '<div class="tk"><div class="ic">' + (TASK_ICON[k.id] || '⭐') + '</div><span>' + esc(t('t_' + k.id)) + '<br><small>' + esc(t('rew', { n: k.reward })) + '</small></span><button class="bt sm c" ' + (done ? 'disabled' : '') + ' ' + tg('task', k.id) + '>' + esc(done ? t('done') : taskReady(k.id) ? t('claim') : t('go')) + '</button></div>';
      }).join('') + '</div></div></div>';
  }

  function friendsV() {
    return '<div class="pg">' + hd(t('ftitle'), t('fsub')) + '<div class="bd"><div class="ghost">🎁<img alt="" src="' + S.ch + '">🎁</div>' +
      '<div class="cd"><div style="color:var(--mute)">' + esc(t('link')) + '</div><div class="lnk">' + esc(refLink()) + '</div><div class="row"><button class="bt sm" ' + tg('copy') + '>' + esc(t('copy')) + '</button></div></div>' +
      '<div class="row"><div class="cd" style="flex:1"><b class="big2" style="font-size:30px;display:block">' + CFG.referral.coins + '</b>' + esc(t('cpf')) + '</div><div class="cd" style="flex:1"><b class="big2" style="font-size:30px;display:block">+1</b>' + esc(t('free')) + '</div></div>' +
      '<button class="bt y" style="width:100%;margin-bottom:12px" ' + tg('share') + '>' + esc(t('share')) + '</button>' +
      '<div class="cd"><div class="st"><span>' + esc(t('refs')) + '</span><b>' + st.friends + '</b></div><div class="st" style="border:0"><span>' + esc(t('earned')) + '</span><b>' + st.friends * CFG.referral.coins + '</b></div></div></div></div>';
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
    var n = Object.values(st.inv).reduce(function (a, b) { return a + b; }, 0);
    return '<div class="pg">' + hd(t('wtitle'), t('wsub')) + '<div class="bd">' +
      '<div class="cd g" style="text-align:center">' + esc(t('bal')) + '<div class="big2" style="color:#fff"><i class="cn" style="width:30px;height:30px;display:inline-block;vertical-align:-5px"></i> ' + num(st.coins) + '</div>' + esc(t('rate', { a: rate(), b: st.pond.length })) + '</div>' +
      '<button class="bt" style="width:100%;margin-bottom:12px" ' + tg('depbtn') + '>' + esc(t('dep')) + '</button>' +
      (G.depOpen ? depositV() : '') +
      '<div class="cd"><div class="st"><span>' + esc(t('owned2')) + '</span><b>' + n + '</b></div><div class="st"><span>' + esc(t('inpond2')) + '</span><b>' + st.pond.length + '/' + CFG.maxPond + '</b></div><div class="st" style="border:0"><span>' + esc(t('fr')) + '</span><b>' + st.friends + '</b></div></div>' +
      '<b style="font:400 24px var(--hf)">' + esc(t('hist')) + '</b><div class="cd" style="margin-top:8px">' +
      st.log.slice(0, 15).map(function (h) {
        return '<div class="st"><span>' + esc(I18N.label(h.l)) + '<br><small style="color:var(--mute)">' + new Date(h.t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '</small></span><b style="color:' + (h.a < 0 ? '#d33' : 'var(--gold)') + '">' + (h.a > 0 ? '+' : '') + num(h.a) + '</b></div>';
      }).join('') + '</div></div></div>';
  }

  function tick() {
    var c = $('#cp'); if (c) c.textContent = pend() + ' / ' + cap();
  }
  function refreshHud() {
    var a = $('#hc'), b = $('#hf'), r = $('#hr');
    if (a) a.textContent = num(st.coins);
    if (b) b.textContent = st.pond.length + ' / ' + CFG.maxPond;
    if (r) r.textContent = rate();
    tick();
  }

  function draw(force) {
    clearInterval(G.t2);
    if (!st) return;
    var sig = st.pond.join(',');
    // the pond keeps swimming: when only numbers changed, just update the numbers
    if (!force && G.tab === 'pond' && Pond.active() && $('#pw') && sig === G.sig) {
      refreshHud();
      G.t2 = setInterval(tick, 1000);
      return;
    }
    Pond.unmount();
    var view = { pond: pondV, fish: fishV, task: taskV, friends: friendsV, wallet: walletV }[G.tab];
    $('#view').innerHTML = view();
    if (G.tab !== 'pond') return;
    G.sig = sig;
    Pond.mount($('#pw'), st.pond.map(function (id) { var f = by(id); return { id: id, f: f.f, s: f.s }; }));
    G.t2 = setInterval(tick, 1000);
  }

  async function boot() {
    $('#view').innerHTML = '<div class="load"><span>' + esc(t('loading')) + '</span></div>';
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
