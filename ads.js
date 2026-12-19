// FILE PATH: /ads.js  (put directly in the main page of repo: pond master (game repo), no folder)
// Shows one rewarded ad and says true (watched) or false (skipped / failed).
//   Ads.watch('adsgram')  -> Adsgram  (needs ADSGRAM_BLOCK in site-config.js + the sad.min.js script in index.html)
//   Ads.watch('giga')     -> Giga Pub (needs GIGA_ID in site-config.js; the Giga script is loaded from here)
// Without a block / project id a 10 second DEMO ad is shown. The server only accepts ads when ADS_ENABLED=1,
// so keep that OFF until the real ad networks are connected.
(function (w) {
  'use strict';
  function cfg() { return w.PM_CONFIG || {}; }

  function demo() {
    return new Promise(function (resolve) {
      var d = document.createElement('div');
      d.className = 'modal';
      d.style.alignItems = 'center';
      var left = 10;
      d.innerHTML = '<div class="sheet" style="border-radius:26px;margin:0 20px;text-align:center"><h3>Ad (demo)</h3><div style="font:400 54px var(--hf)" id="adn">10</div></div>';
      document.getElementById('app').appendChild(d);
      var iv = setInterval(function () {
        left--;
        var n = d.querySelector('#adn'); if (n) n.textContent = left;
        if (left <= 0) { clearInterval(iv); d.remove(); resolve(true); }
      }, 1000);
    });
  }

  // ---------- Adsgram ----------
  function adsgram() {
    var id = cfg().ADSGRAM_BLOCK;
    if (id && w.Adsgram) {
      try {
        return w.Adsgram.init({ blockId: String(id) }).show().then(function () { return true; }, function () { return false; });
      } catch (e) { return Promise.resolve(false); }
    }
    return demo();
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
    if (!id) return demo();
    return loadGiga(id).then(function (ok) {
      if (!ok) return false;
      // showGiga() resolves when the ad was watched and rejects when it was skipped / no ad is available
      return Promise.resolve(w.showGiga()).then(function () { return true; }, function () { return false; });
    });
  }

  function watch(net) {
    return net === 'giga' ? giga() : adsgram();
  }
  w.Ads = { watch: watch };
})(window);
