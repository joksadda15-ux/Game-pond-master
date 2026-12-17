// FILE PATH: /ads.js  (put directly in the main page of repo: pond master (game repo), no folder)
// Shows one rewarded ad and says true (watched) or false (skipped / failed).
//  - If site-config.js has ADSGRAM_BLOCK (your block id from adsgram.ai) the real Adsgram ad is shown.
//    (also add  <script src="https://sad.adsgram.ai/js/sad.min.js"></script>  to index.html)
//  - Otherwise a 10 second DEMO ad is shown. The server only accepts ads when ADS_ENABLED=1,
//    so keep that OFF until a real ad network is connected.
(function (w) {
  'use strict';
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
  function watch() {
    var id = (w.PM_CONFIG || {}).ADSGRAM_BLOCK;
    if (id && w.Adsgram) {
      return w.Adsgram.init({ blockId: id }).show().then(function () { return true; }, function () { return false; });
    }
    return demo();
  }
  w.Ads = { watch: watch };
})(window);
