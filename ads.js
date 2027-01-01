// FILE PATH: /ads.js  (put directly in the main page of repo: pond master (game repo), no folder)
// Shows one rewarded ad and says true (watched) or false (skipped / failed).
//   Ads.watch('adsgram')  -> Adsgram  (needs ADSGRAM_BLOCK in site-config.js + the sad.min.js script in index.html)
//   Ads.watch('giga')     -> Giga Pub (needs GIGA_ID in site-config.js; the Giga script is loaded from here)
//   Ads.watch('adexium')  -> Adexium  (needs ADEXIUM_WID in site-config.js + the adexium-widget script in index.html)
//   Ads.interstitial()    -> Adsgram interstitial (ADSGRAM_INT_BLOCK, id like int-12345), used when the player buys feed and every minute on the Pond page (see game.js)
// A network without its id in site-config.js shows no ad (the player just sees "Ad was not completed").
// The server only accepts ads when ADS_ENABLED=1 is set on Render.
(function (w) {
  'use strict';
  function cfg() { return w.PM_CONFIG || {}; }

  // ---------- Adsgram ----------
  function adsgram() {
    var id = cfg().ADSGRAM_BLOCK;
    w.Ads.reason = '';
    if (!id || !w.Adsgram) { w.Ads.reason = 'load'; return Promise.resolve(false); }
    try {
      return w.Adsgram.init({ blockId: String(id) }).show().then(function () { return true; }, function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }

  // ---------- Giga Pub ----------
  var gigaLoad = null;
  function loadGiga(id) {
    if (typeof w.showGiga === 'function') return Promise.resolve(true);
    if (gigaLoad) return gigaLoad;
    gigaLoad = new Promise(function (resolve) {
      var sc = document.createElement('script');
      sc.src = 'https://ad.gigapub.tech/script?id=' + encodeURIComponent(id);
      sc.async = true;
      sc.onload = function () { resolve(typeof w.showGiga === 'function'); };
      sc.onerror = function () { gigaLoad = null; resolve(false); };
      document.head.appendChild(sc);
    });
    return gigaLoad;
  }
  function giga() {
    var id = cfg().GIGA_ID;
    if (!id) return Promise.resolve(false);
    return loadGiga(id).then(function (ok) {
      if (!ok) return false;
      // showGiga() resolves when the ad was watched and rejects when it was skipped / no ad is available
      var asked = Date.now();
      return Promise.resolve(w.showGiga()).then(function () { w.Ads.seen = Date.now() - asked; return true; }, function () { return false; });
    });
  }

  // ---------- Adsgram interstitial (shown when feeding a fish; never blocks the feeding) ----------
  var intCtl = null;
  function interstitial() {
    var id = cfg().ADSGRAM_INT_BLOCK;
    if (!id || !w.Adsgram) return Promise.resolve(false);
    try {
      if (!intCtl) {
        intCtl = w.Adsgram.init({ blockId: String(id) });
        // note the moment the ad really appears: the 10 second rule must not count the loading time
        if (intCtl.addEventListener) intCtl.addEventListener('onStart', function () { w.Ads.intStart = Date.now(); });
      }
      w.Ads.intStart = 0;
      var asked = Date.now();
      var show = intCtl.show().then(function () { w.Ads.seen = Date.now() - (w.Ads.intStart || asked); return true; }, function (r) {
        // crossed after it appeared: remember that it WAS on screen, so no other network plays after it
        if (r && (r.state === 'playing' || r.state === 'destroy' || r.error === false)) w.Ads.intStart = w.Ads.intStart || Date.now();
        return false;
      });
      var cap = new Promise(function (r) { setTimeout(function () { r(false); }, 120000); }); // never hang the game (long: the player may click the ad and come back)
      return Promise.race([show, cap]);
    } catch (e) { return Promise.resolve(false); }
  }

  // ---------- Adexium (rewarded interstitial, button mode - no autoMode, so no random popups) ----------
  // Ads.reason tells WHY the last ad failed: 'load' (script blocked) | 'noad' (no ad for this user / placement not approved yet)
  //   | 'err' (request failed) | 'closed' (closed before the end). game.js shows a matching message.
  var adx = null;
  function adexium() {
    var id = cfg().ADEXIUM_WID;
    w.Ads.reason = '';
    if (!id) { w.Ads.reason = 'load'; return Promise.resolve(false); }
    if (typeof w.AdexiumWidget !== 'function') { w.Ads.reason = 'load'; return Promise.resolve(false); }
    try { if (!adx) adx = new w.AdexiumWidget({ wid: String(id), adFormat: 'interstitial', debug: !!cfg().ADEXIUM_DEBUG }); } catch (e) { w.Ads.reason = 'load'; return Promise.resolve(false); }
    var a = adx;
    return new Promise(function (resolve) {
      var fin = false, completed = false, shown = false, hs = {}, timer = null, at = 0, closedAt = 0, clicked = false;
      function end(ok, why) {
        if (fin) return; fin = true; clearTimeout(timer);
        Object.keys(hs).forEach(function (ev) { try { a.off(ev, hs[ev]); } catch (e) { /* ignore */ } });
        w.Ads.reason = ok ? '' : (why || 'closed');
        w.Ads.seen = clicked ? 10000 : at ? (closedAt || Date.now()) - at : 0; // clicked the ad = counts in full
        try { console.log('[Adexium] result:', ok ? 'rewarded' : 'failed (' + w.Ads.reason + ')'); } catch (e) { /* ignore */ }
        resolve(ok);
      }
      hs.adReceived = function (ads) { try { clearTimeout(timer); timer = setTimeout(function () { end(completed || shown, 'closed'); }, 60000); console.log('[Adexium] ad received'); shown = true; at = Date.now(); a.displayAd(ads); } catch (e) { end(false, 'err'); } };
      hs.noAdFound = function () { end(false, 'noad'); };
      hs.requestAdError = function () { end(false, 'err'); };
      hs.adPlaybackCompleted = function () { completed = true; setTimeout(function () { end(true); }, 4000); };
      hs.adRedirected = function () { completed = true; clicked = true; setTimeout(function () { end(true); }, 1500); }; // the player tapped the ad: counts as watched
      hs.adClosed = function () { closedAt = Date.now(); setTimeout(function () { end(completed || shown, 'closed'); }, 1500); }; // interstitial: seen and closed = watched
      Object.keys(hs).forEach(function (ev) { a.on(ev, hs[ev]); });
      timer = setTimeout(function () { end(false, 'noad'); }, 8000); // no ad arrived in 8 s = no ad, try the next network
      try { var r = a.requestAd('interstitial'); if (r && r.catch) r.catch(function () { end(false, 'err'); }); } catch (e) { end(false, 'err'); }
    });
  }

  // plain (no reward) Adexium interstitial, part of the Pond page popup
  function adexiumInt() {
    var id = cfg().ADEXIUM_WID;
    if (!id || typeof w.AdexiumWidget !== 'function') return Promise.resolve(false);
    try { if (!adx) adx = new w.AdexiumWidget({ wid: String(id), adFormat: 'interstitial', debug: !!cfg().ADEXIUM_DEBUG }); } catch (e) { return Promise.resolve(false); }
    var a = adx;
    return new Promise(function (res) {
      var fin = false, hs = {}, tm;
      function end(ok) { if (fin) return; fin = true; clearTimeout(tm); Object.keys(hs).forEach(function (ev) { try { a.off(ev, hs[ev]); } catch (e) { /* ignore */ } }); res(ok); }
      hs.adReceived = function (ads) { clearTimeout(tm); tm = setTimeout(function () { end(true); }, 45000); try { a.displayAd(ads); } catch (e) { end(false); } }; // an ad is on screen: not "no ad"
      hs.noAdFound = function () { end(false); };
      hs.requestAdError = function () { end(false); };
      hs.adClosed = function () { end(true); };
      Object.keys(hs).forEach(function (ev) { a.on(ev, hs[ev]); });
      tm = setTimeout(function () { end(false); }, 15000);
      try { a.requestAd('interstitial'); } catch (e) { end(false); }
    });
  }

  // Adsgram rewarded ad of one given block (ponds 4-6 use their own block with its own Reward URL)
  var rewCtl = {};
  function reward(id) {
    if (!id || !w.Adsgram) return Promise.resolve(false);
    try {
      if (!rewCtl[id]) rewCtl[id] = w.Adsgram.init({ blockId: String(id) });
      return rewCtl[id].show().then(function () { return true; }, function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }

  function watch(net) {
    return net === 'giga' ? giga() : net === 'adexium' ? adexium() : adsgram();
  }
  // Every ad goes through here, so we know if an ad is on screen now and when the last one ended
  function tracked(fn) {
    return function () {
      w.Ads.busy++;
      function done() { w.Ads.busy--; w.Ads.lastEnd = Date.now(); }
      return fn.apply(null, arguments).then(function (v) { done(); return v; }, function (e) { done(); throw e; });
    };
  }

  // The automatic Adexium ad (game.js calls it). It has its own widget, so it never mixes with the ads the player asks for.
  // canShow() is asked again when the ad arrives: if something else started meanwhile, the ad is not shown.
  var autoW = null;
  function autoAd(canShow) {
    var id = cfg().ADEXIUM_WID;
    if (!id || typeof w.AdexiumWidget !== 'function') return Promise.resolve(false);
    try { if (!autoW) autoW = new w.AdexiumWidget({ wid: String(id), adFormat: 'interstitial', debug: !!cfg().ADEXIUM_DEBUG }); } catch (e) { return Promise.resolve(false); }
    var a = autoW;
    return new Promise(function (res) {
      var fin = false, shown = false, hs = {}, tm = null;
      function end() {
        if (fin) return; fin = true; clearTimeout(tm);
        Object.keys(hs).forEach(function (ev) { try { a.off(ev, hs[ev]); } catch (e) { /* ignore */ } });
        if (shown) { w.Ads.busy--; w.Ads.lastEnd = Date.now(); }
        res(shown);
      }
      hs.adReceived = function (ads) {
        if (fin || shown) return;
        if (!canShow()) return end();
        shown = true; w.Ads.busy++;
        clearTimeout(tm); tm = setTimeout(end, 120000); // safety, if the network never says "closed"
        try { a.displayAd(ads); } catch (e) { end(); }
      };
      hs.noAdFound = end;
      hs.requestAdError = end;
      hs.adClosed = end; // the player closed the ad: the waiting time starts now
      hs.adPlaybackCompleted = function () { clearTimeout(tm); tm = setTimeout(end, 15000); };
      hs.adRedirected = function () { clearTimeout(tm); tm = setTimeout(end, 3000); };
      Object.keys(hs).forEach(function (ev) { a.on(ev, hs[ev]); });
      tm = setTimeout(end, 15000); // no answer = no ad
      try { var r = a.requestAd('interstitial'); if (r && r.catch) r.catch(end); } catch (e) { end(); }
    });
  }

  w.Ads = { watch: tracked(watch), reward: tracked(reward), interstitial: tracked(interstitial), adexiumInt: tracked(adexiumInt), autoAd: autoAd, busy: 0, lastEnd: Date.now(), intStart: 0, seen: 0, reason: '' };
})(window);
