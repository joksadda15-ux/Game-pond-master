// FILE PATH: /pond.js  (put directly in the main page of repo: pond master (game repo), no folder)
// The pond scene: full-screen water with moving light, fish that swim like real fish,
// food that floats, fish that eat it, and fish that get scared when you touch the water.
(function (w) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var E = null;
  var mem = []; // remembers each fish position (as 0..1) when the scene is rebuilt
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var snd = function (k) { try { w.Snd && w.Snd.play(k); } catch (e) { /* ignore */ } };
  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  function svgEl(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // ---------- layout: floor, shore, plants ----------
  // photo mode: the scenery is the picture ui-scene.jpg, so fish may swim only inside the water part of it
  function photoRect() {
    var W = E.W, H = E.H, x0 = W * 0.2, x1 = W * 0.86, y0 = H * 0.23, y1 = H * 0.85;
    if (E.view) {
      var b = E.box.getBoundingClientRect(), v = E.view.getBoundingClientRect();
      x0 = Math.max(x0, v.left - b.left + 16); x1 = Math.min(x1, v.right - b.left - 16);
    }
    if (x1 - x0 < 140) { var m = (x0 + x1) / 2; x0 = m - 70; x1 = m + 70; }
    return { x0: x0, y0: y0, x1: x1, y1: y1 };
  }

  function layout() {
    var W = E.box.clientWidth, H = E.box.clientHeight;
    E.W = W; E.H = H;
    var top = Math.round(clamp(H * 0.2, 128, 176)), bot = 96, side = 14;
    E.wr = E.photo ? photoRect() : { x0: side, y0: top, x1: W - side, y1: H - bot };
    E.fw = clamp(W * (E.photo ? 0.115 : 0.125), 40, 62); // small fish: up to 12 swim here
    E.dpr = Math.min(2, w.devicePixelRatio || 1);
    var fx = E.fx; fx.width = Math.round(W * E.dpr); fx.height = Math.round(H * E.dpr);
    if (!E.photo) {
    // low-resolution water pictures (cheap to draw, smooth when stretched)
      var q = 4, lw = Math.ceil(W / q), lh = Math.ceil(H / q);
      [E.wa, E.wb].forEach(function (c) { c.width = lw; c.height = lh; });
      E.lw = lw; E.lh = lh;
      E.ida = E.wa.getContext('2d').createImageData(lw, lh);
      E.idb = E.wb.getContext('2d').createImageData(lw, lh);
      E.depth = new Float32Array(lw * lh);
      var ramp = Math.min(E.wr.x1 - E.wr.x0, E.wr.y1 - E.wr.y0) * 0.2;
      for (var j = 0; j < lh; j++) for (var i = 0; i < lw; i++) {
        var x = i * q, y = j * q;
        var d = Math.min(x - E.wr.x0, E.wr.x1 - x, y - E.wr.y0, E.wr.y1 - y);
        var u = clamp(d / ramp, 0, 1);
        E.depth[j * lw + i] = d < 0 ? -1 : u * u * (3 - 2 * u);
      }
      buildFloor(); buildShore();
    }
    // keep fish inside after a resize
    E.fish.forEach(function (f) { f.x = clamp(f.x, E.wr.x0 + 30, E.wr.x1 - 30); f.y = clamp(f.y, E.wr.y0 + 30, E.wr.y1 - 30); sizeFish(f); });
  }

  function buildFloor() {
    if (E.photo) return;
    var W = E.W, H = E.H, wr = E.wr, s = E.floor;
    s.innerHTML = '';
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var defs = svgEl('defs', {}, s);
    var g = svgEl('linearGradient', { id: 'sand', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    svgEl('stop', { offset: 0, 'stop-color': '#e6d49a' }, g); svgEl('stop', { offset: 1, 'stop-color': '#bf9f62' }, g);
    svgEl('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#sand)' }, s);
    var k;
    for (k = 0; k < 46; k++) { // pebbles
      var px = rnd(wr.x0, wr.x1), py = rnd(wr.y0, wr.y1), r = rnd(3, 9);
      svgEl('ellipse', { cx: px, cy: py, rx: r, ry: r * 0.7, fill: ['#a89878', '#8f8b82', '#c9b68a', '#7d7a73'][k % 4], opacity: 0.85 }, s);
      svgEl('ellipse', { cx: px - r * 0.25, cy: py - r * 0.25, rx: r * 0.4, ry: r * 0.25, fill: '#fff', opacity: 0.25 }, s);
    }
    // seaweed: swaying strands, mostly near the edges
    for (k = 0; k < 11; k++) {
      var side = k % 4, bx, by;
      if (side === 0) { bx = rnd(wr.x0 + 10, wr.x1 - 10); by = wr.y1 - rnd(2, 14); }
      else if (side === 1) { bx = wr.x0 + rnd(4, 20); by = rnd(wr.y0 + 60, wr.y1 - 20); }
      else if (side === 2) { bx = wr.x1 - rnd(4, 20); by = rnd(wr.y0 + 60, wr.y1 - 20); }
      else { bx = rnd(wr.x0 + 20, wr.x1 - 20); by = wr.y0 + rnd(8, 30); }
      var grp = svgEl('g', { class: 'wd', style: 'transform-origin:' + bx + 'px ' + by + 'px;animation-delay:' + (-rnd(0, 4)).toFixed(2) + 's' }, s);
      for (var b = 0; b < 3; b++) {
        var h = rnd(34, 62), dx = (b - 1) * 8 + rnd(-3, 3), col = ['#2f9a4a', '#3fae55', '#277f3c'][b];
        svgEl('path', { d: 'M' + (bx + (b - 1) * 5) + ' ' + by + ' q ' + (dx * 1.6) + ' ' + (-h * 0.5) + ' ' + dx + ' ' + (-h), fill: 'none', stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round' }, grp);
      }
    }
  }

  function buildShore() {
    if (E.photo) return;
    var W = E.W, H = E.H, wr = E.wr, s = E.shore;
    s.innerHTML = '';
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var defs = svgEl('defs', {}, s);
    var pat = svgEl('pattern', { id: 'gr', width: 46, height: 46, patternUnits: 'userSpaceOnUse' }, defs);
    svgEl('rect', { width: 46, height: 46, fill: '#63bb35' }, pat);
    svgEl('path', { d: 'M8 20l3-8 3 8M30 38l3-8 3 8', stroke: '#8fdc55', 'stroke-width': 2.5, fill: 'none', 'stroke-linecap': 'round' }, pat);
    var gr = svgEl('radialGradient', { id: 'vg', cx: 0.5, cy: 0.5, r: 0.75 }, defs);
    svgEl('stop', { offset: 0.55, 'stop-color': '#000', 'stop-opacity': 0 }, gr); svgEl('stop', { offset: 1, 'stop-color': '#0b3d12', 'stop-opacity': 0.35 }, gr);
    // wobbly rounded outline of the water
    var pts = [], R = 46, step = 13, i, a;
    var x0 = wr.x0, y0 = wr.y0, x1 = wr.x1, y1 = wr.y1;
    var push = function (x, y, nx, ny) { var n = Math.sin(pts.length * 0.9) * 3 + Math.sin(pts.length * 2.3) * 2.2; pts.push([x + nx * n, y + ny * n]); };
    for (i = x0 + R; i < x1 - R; i += step) push(i, y0, 0, -1);
    for (a = -90; a < 0; a += 10) push(x1 - R + Math.cos(a * Math.PI / 180) * R, y0 + R + Math.sin(a * Math.PI / 180) * R, 1, -1);
    for (i = y0 + R; i < y1 - R; i += step) push(x1, i, 1, 0);
    for (a = 0; a < 90; a += 10) push(x1 - R + Math.cos(a * Math.PI / 180) * R, y1 - R + Math.sin(a * Math.PI / 180) * R, 1, 1);
    for (i = x1 - R; i > x0 + R; i -= step) push(i, y1, 0, 1);
    for (a = 90; a < 180; a += 10) push(x0 + R + Math.cos(a * Math.PI / 180) * R, y1 - R + Math.sin(a * Math.PI / 180) * R, -1, 1);
    for (i = y1 - R; i > y0 + R; i -= step) push(x0, i, -1, 0);
    for (a = 180; a < 270; a += 10) push(x0 + R + Math.cos(a * Math.PI / 180) * R, y0 + R + Math.sin(a * Math.PI / 180) * R, -1, -1);
    var d = 'M0 0H' + W + 'V' + H + 'H0Z M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L') + 'Z';
    svgEl('path', { d: d, fill: 'url(#gr)', 'fill-rule': 'evenodd' }, s);
    svgEl('path', { d: d, fill: 'url(#vg)', 'fill-rule': 'evenodd' }, s);
    var inner = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L') + 'Z';
    svgEl('path', { d: inner, fill: 'none', stroke: '#d9c58a', 'stroke-width': 10, 'stroke-linejoin': 'round' }, s);
    svgEl('path', { d: inner, fill: 'none', stroke: '#fff', 'stroke-width': 2.5, opacity: 0.35, 'stroke-linejoin': 'round' }, s);
    // stones along the edge
    pts.forEach(function (p, k) {
      if (k % 2) return;
      var r = rnd(6, 12), c = ['#9aa1a8', '#868d94', '#aab1b7'][k % 3];
      svgEl('ellipse', { cx: p[0], cy: p[1], rx: r, ry: r * 0.72, fill: c, stroke: '#4d555c', 'stroke-width': 2 }, s);
      svgEl('ellipse', { cx: p[0] - r * 0.3, cy: p[1] - r * 0.3, rx: r * 0.4, ry: r * 0.22, fill: '#fff', opacity: 0.35 }, s);
    });
    var use = function (id, x, y, wd, ht, extra) { svgEl('use', { href: '#' + id, x: x, y: y, width: wd, height: ht, style: 'filter:drop-shadow(0 4px 3px #0003)' + (extra || '') }, s); };
    // trees behind the top bar, bushes and rocks at the sides
    var tw = clamp(W * 0.27, 96, 130);
    [[-0.07, -6], [0.14, -22], [0.36, -10], [0.58, -26], [0.8, -8]].forEach(function (t) { use('tree', t[0] * W, t[1], tw, tw * 1.1); });
    use('tree', -tw * 0.45, H * 0.47, tw, tw * 1.1); use('tree', W - tw * 0.55, H * 0.6, tw, tw * 1.1);
    use('bush', -14, H * 0.3, 84, 52); use('bush', W - 74, H * 0.34, 84, 52); use('bush', -16, H - 150, 84, 52); use('bush', W - 70, H - 160, 84, 52);
    use('rock', W - 64, H * 0.5, 58, 38); use('rock', 8, H * 0.66, 54, 36);
    // reeds standing in the water
    use('reed', wr.x1 - 54, wr.y0 - 24, 64, 84); use('reed', wr.x0 - 6, wr.y1 - 70, 58, 80); use('reed', wr.x0 + 30, wr.y0 - 18, 46, 64);
  }

  function buildLilies() {
    if (E.photo) return;
    var wr = E.wr, s = E.lil, W = E.W, H = E.H;
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    s.innerHTML = '';
    var spots = [[0.16, 0.2, 62, 'lily'], [0.8, 0.3, 54, 'lotus'], [0.7, 0.8, 66, 'lily'], [0.22, 0.72, 58, 'lotus'], [0.52, 0.12, 46, 'lily']];
    spots.forEach(function (p, k) {
      var x = wr.x0 + (wr.x1 - wr.x0) * p[0], y = wr.y0 + (wr.y1 - wr.y0) * p[1], sz = p[2];
      var g = svgEl('g', { class: 'lp', style: 'animation-delay:' + (-k * 1.3) + 's' }, s);
      svgEl('ellipse', { cx: x + 4, cy: y + sz * 0.3, rx: sz * 0.5, ry: sz * 0.2, fill: '#00334d', opacity: 0.28 }, g);
      svgEl('use', { href: '#' + p[3], x: x - sz / 2, y: y - sz * 0.36, width: sz, height: sz * 0.72 }, g);
    });
  }

  // ---------- fish ----------
  function sizeFish(f) {
    f.w = E.fw * f.s;
    f.el.style.width = f.w + 'px';
    f.sh.style.width = f.w * 0.78 + 'px'; f.sh.style.height = f.w * 0.26 + 'px';
  }
  function pickTarget(f) {
    var wr = E.wr, m = f.w * 0.55;
    f.tx = rnd(wr.x0 + m, wr.x1 - m); f.ty = rnd(wr.y0 + m, wr.y1 - m);
    f.wait = Math.random() < 0.25 ? rnd(0.4, 1.6) : 0;
  }
  function makeFish(i, def) {
    var f = { i: i, id: def.id, fr: def.f, s: def.s || 1, ph: rnd(0, 6), fi: 0, face: 1, vx: 0, vy: 0, base: rnd(26, 44), wait: 0,
      scareT: 0, scareMax: 1, ang: 0, fleeSp: 0, mark: 0, eatT: 0, happyT: 0, heart: 0, bub: 0, tilt: 0 };
    f.sh = el('div', 'pfs', E.sl);
    f.el = el('div', 'pf', E.fl);
    f.img = el('img', '', f.el); f.img.alt = ''; f.img.draggable = false; f.img.src = f.fr[0];
    var m = mem[i], wr = E.wr;
    if (m) { f.x = wr.x0 + m.fx * (wr.x1 - wr.x0); f.y = wr.y0 + m.fy * (wr.y1 - wr.y0); f.vx = m.vx; f.vy = m.vy; f.face = m.face; }
    else { f.x = rnd(wr.x0 + 60, wr.x1 - 60); f.y = rnd(wr.y0 + 60, wr.y1 - 60); }
    sizeFish(f);
    pickTarget(f);
    return f;
  }

  function nearestFood(f) {
    var best = null, bd = 1e9;
    for (var k = 0; k < E.food.length; k++) {
      var p = E.food[k]; if (p.z > 0) continue;
      if (p.own !== undefined && p.own !== f.i) continue; // food thrown for one fish is eaten only by that fish
      var d = Math.hypot(p.x - f.x, p.y - f.y);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }
  function ripple(x, y, max, a) { E.rip.push({ x: x, y: y, r: 2, max: max, a: a || 0.8 }); if (E.rip.length > 40) E.rip.shift(); }
  function bubble(x, y, sz) { E.bub.push({ x: x, y: y, r: sz || rnd(1.5, 3.5), vy: rnd(18, 34), ph: rnd(0, 6), life: 1 }); if (E.bub.length > 70) E.bub.shift(); }
  function heart(x, y) { E.hrt.push({ x: x + rnd(-8, 8), y: y, t: 0 }); if (E.hrt.length > 24) E.hrt.shift(); }

  function scare(x, y) {
    var R = Math.min(E.W, E.H) * 0.4, hit = false;
    ripple(x, y, 70, 0.9); ripple(x, y, 120, 0.55);
    E.fish.forEach(function (f) {
      var d = Math.hypot(f.x - x, f.y - y);
      var direct = d < f.w * 0.6;
      if (d > R && !direct) return;
      var p = direct ? 1 : 1 - d / R;
      f.scareMax = 0.8 + p * 1.2; f.scareT = f.scareMax; f.fleeSp = 190 + p * 330;
      f.ang = Math.atan2(f.y - y, f.x - x) + rnd(-0.4, 0.4);
      if (p > 0.3) f.mark = 1.1;
      f.eatT = 0; hit = true;
      for (var k = 0; k < 3; k++) bubble(f.x + rnd(-8, 8), f.y + rnd(-6, 6));
    });
    snd(hit ? 'scare' : 'splash');
    try { w.Telegram.WebApp.HapticFeedback.impactOccurred(hit ? 'medium' : 'light'); } catch (e) { /* ignore */ }
  }

  function feed() {
    if (!E) return false;
    if (E.food.length > 18) return false;
    var wr = E.wr, cx = rnd(wr.x0 + 70, wr.x1 - 70), cy = rnd(wr.y0 + 90, wr.y1 - 90);
    for (var k = 0; k < 9; k++) {
      var a = rnd(0, 6.28), r = Math.sqrt(Math.random()) * 58;
      E.food.push({ x: clamp(cx + Math.cos(a) * r, wr.x0 + 14, wr.x1 - 14), y: clamp(cy + Math.sin(a) * r, wr.y0 + 14, wr.y1 - 14), z: 1 + k * 0.11, life: 16, ph: rnd(0, 6), eaten: 0 });
    }
    E.fedAt = E.t; E.fedAte = 0; E.splashed = false;
    try { w.Telegram.WebApp.HapticFeedback.impactOccurred('light'); } catch (e) { /* ignore */ }
    return true;
  }

  // throw food for ONE fish (i = index in the fish list); col = pellet colour of the feed type
  function feedFish(i, col) {
    if (!E || !E.fish[i]) return false;
    var f = E.fish[i], wr = E.wr;
    for (var k = 0; k < 6; k++) {
      var a = rnd(0, 6.28), r = Math.sqrt(Math.random()) * 26;
      E.food.push({ x: clamp(f.x + Math.cos(a) * r, wr.x0 + 10, wr.x1 - 10), y: clamp(f.y + Math.sin(a) * r, wr.y0 + 10, wr.y1 - 10), z: 0.5 + k * 0.1, life: 14, ph: rnd(0, 6), eaten: 0, own: i, col: col });
    }
    E.splashed = false;
    try { w.Telegram.WebApp.HapticFeedback.impactOccurred('light'); } catch (e) { /* ignore */ }
    return true;
  }

  // ---------- one frame ----------
  function stepFish(dt) {
    var wr = E.wr, m;
    // fish gently push each other apart so they do not stack
    for (var a = 0; a < E.fish.length; a++) for (var b = a + 1; b < E.fish.length; b++) {
      var A = E.fish[a], B = E.fish[b], sx = B.x - A.x, sy = B.y - A.y, sd = Math.hypot(sx, sy) || 1, lim = (A.w + B.w) * 0.3;
      if (sd < lim) { var push = (lim - sd) * 1.2 * dt * 6; A.x -= sx / sd * push; A.y -= sy / sd * push; B.x += sx / sd * push; B.y += sy / sd * push; }
    }
    E.fish.forEach(function (f) {
      f.scareT = Math.max(0, f.scareT - dt); f.eatT = Math.max(0, f.eatT - dt); f.happyT = Math.max(0, f.happyT - dt); f.mark = Math.max(0, f.mark - dt);
      var tx = f.tx, ty = f.ty, sp = f.base, k = 1.6;
      if (f.scareT > 0) {
        var pw = f.scareT / f.scareMax;
        tx = f.x + Math.cos(f.ang) * 300; ty = f.y + Math.sin(f.ang) * 300;
        sp = 55 + f.fleeSp * pw; k = 9;
        f.bub -= dt; if (f.bub <= 0) { f.bub = 0.07; bubble(f.x - f.face * f.w * 0.4, f.y + rnd(-4, 4), rnd(1.5, 3)); }
      } else {
        var food = nearestFood(f);
        if (food) { tx = food.x; ty = food.y; sp = 90 + (f.happyT > 0 ? 20 : 0); k = 3; }
        else if (f.wait > 0) { f.wait -= dt; sp = 6; }
        else {
          if (Math.hypot(f.tx - f.x, f.ty - f.y) < 16) pickTarget(f);
          sp = f.base * (f.happyT > 0 ? 1.7 : 1);
        }
        if (f.happyT > 0) { f.heart -= dt; if (f.heart <= 0) { f.heart = 0.4; heart(f.x, f.y - f.w * 0.3); } }
      }
      var dx = tx - f.x, dy = ty - f.y, d = Math.hypot(dx, dy) || 1;
      var want = Math.min(sp, d * 3);
      f.vx += (dx / d * want - f.vx) * Math.min(1, dt * k);
      f.vy += (dy / d * want - f.vy) * Math.min(1, dt * k);
      f.x += f.vx * dt; f.y += f.vy * dt;
      // walls: bounce while fleeing, turn around while swimming
      m = f.w * 0.42;
      var hitx = false, hity = false;
      if (f.x < wr.x0 + m) { f.x = wr.x0 + m; hitx = true; } else if (f.x > wr.x1 - m) { f.x = wr.x1 - m; hitx = true; }
      if (f.y < wr.y0 + m * 0.7) { f.y = wr.y0 + m * 0.7; hity = true; } else if (f.y > wr.y1 - m * 0.7) { f.y = wr.y1 - m * 0.7; hity = true; }
      if (hitx || hity) {
        if (f.scareT > 0) { f.ang = hitx ? Math.PI - f.ang : -f.ang; if (hitx) f.vx *= -0.4; if (hity) f.vy *= -0.4; }
        else pickTarget(f);
      }
      // eat
      if (f.scareT <= 0) {
        for (var q = E.food.length - 1; q >= 0; q--) {
          var p = E.food[q];
          if (p.z <= 0 && Math.hypot(p.x - f.x, p.y - f.y) < f.w * 0.3) {
            E.food.splice(q, 1);
            f.eatT = 0.4; f.vx *= 0.3; f.vy *= 0.3;
            ripple(p.x, p.y, 26, 0.7); bubble(p.x, p.y); bubble(p.x + 5, p.y - 3);
            E.fedAte++; snd('eat');
            if (!E.food.some(function (x) { return x.own === f.i; }) && p.own !== undefined) {
              f.happyT = 3.2; f.heart = rnd(0, 0.3); snd('happy');
            } else if (!E.food.length && E.fedAte > 0) {
              E.fish.forEach(function (o) { o.happyT = 2.6; o.heart = rnd(0, 0.3); });
              snd('happy'); E.fedAte = 0;
            }
          }
        }
      }
      // look direction, tilt, swim animation
      if (Math.abs(f.vx) > 5) f.face = f.vx >= 0 ? 1 : -1;
      var tt = clamp(Math.atan2(f.vy, Math.max(8, Math.abs(f.vx))), -0.6, 0.6) * f.face;
      f.tilt += (tt - f.tilt) * Math.min(1, dt * 6);
      var spd = Math.hypot(f.vx, f.vy);
      f.ph += dt * (2 + spd / 14);
      var fi = Math.floor(f.ph * 1.6) % f.fr.length;
      if (fi !== f.fi) { f.fi = fi; f.img.src = f.fr[fi]; }
      var eat = f.eatT > 0 ? 1 + Math.sin((1 - f.eatT / 0.4) * 3.14) * 0.16 : 1;
      var wob = Math.sin(f.ph * 2.4) * 0.05 + (f.scareT > 0 ? Math.sin(f.ph * 9) * 0.08 : 0) + (f.happyT > 0 ? Math.sin(E.t * 14) * 0.12 : 0);
      var bob = Math.sin(E.t * 1.3 + f.i * 1.7) * 2.5;
      f.el.style.transform = 'translate(' + f.x.toFixed(1) + 'px,' + (f.y + bob).toFixed(1) + 'px) translate(-50%,-50%) rotate(' + (f.tilt + wob).toFixed(3) + 'rad) scale(' + eat.toFixed(3) + ')';
      f.img.style.transform = f.face < 0 ? 'scaleX(-1)' : '';
      f.sh.style.transform = 'translate(' + (f.x + 10).toFixed(1) + 'px,' + (f.y + f.w * 0.34).toFixed(1) + 'px) translate(-50%,-50%)';
      // fish swimming near the top edge leave a faint trail of ripples
      if (spd > 120 && Math.random() < dt * 5) ripple(f.x, f.y, 24, 0.25);
    });
  }

  function stepFx(dt) {
    var i, p, wr = E.wr;
    for (i = E.food.length - 1; i >= 0; i--) {
      p = E.food[i];
      if (p.z > 0) {
        p.z -= dt * 1.5;
        if (p.z <= 0) { p.z = 0; ripple(p.x, p.y, 30, 0.6); if (!E.splashed) { E.splashed = true; snd('splash'); } }
      } else {
        p.life -= dt; p.x += Math.sin(E.t * 0.7 + p.ph) * 3 * dt;
        if (p.life <= 0) E.food.splice(i, 1);
      }
    }
    for (i = E.rip.length - 1; i >= 0; i--) { p = E.rip[i]; p.r += (p.max * 1.1) * dt; p.a -= dt * (p.max > 60 ? 0.55 : 0.9); if (p.a <= 0 || p.r > p.max) E.rip.splice(i, 1); }
    for (i = E.bub.length - 1; i >= 0; i--) { p = E.bub[i]; p.y -= p.vy * dt; p.x += Math.sin(E.t * 3 + p.ph) * 8 * dt; p.life -= dt * 0.4; if (p.life <= 0 || p.y < wr.y0) E.bub.splice(i, 1); }
    for (i = E.hrt.length - 1; i >= 0; i--) { p = E.hrt[i]; p.t += dt; p.y -= 26 * dt; if (p.t > 1.3) E.hrt.splice(i, 1); }
    E.ambT -= dt;
    if (E.ambT <= 0) { E.ambT = rnd(0.5, 1.4); bubble(rnd(wr.x0 + 20, wr.x1 - 20), rnd(wr.y0 + (wr.y1 - wr.y0) * 0.5, wr.y1 - 10), rnd(1.5, 3.5)); }
  }

  function drawWater() {
    var lw = E.lw, lh = E.lh, a = E.ida.data, b = E.idb.data, dp = E.depth, t = E.t, sin = Math.sin;
    var n = 0, i, j, X, Y, A, B, v, r, c, d, o;
    for (j = 0; j < lh; j++) {
      Y = j / lh * 5.4;
      for (i = 0; i < lw; i++, n++) {
        d = dp[n]; o = n * 4;
        if (d < 0) { a[o + 3] = 0; b[o + 3] = 0; continue; }
        X = i / lw * 3.2;
        A = sin(X * 3.1 + Y * 1.7 + t * 0.9 + sin(Y * 2.3 - t * 0.6) * 1.4);
        B = sin(X * 2.2 - Y * 2.9 - t * 0.7 + sin(X * 3.4 + t * 0.8) * 1.2);
        v = 1 - Math.abs((A + B) * 0.5); r = v * v; r = r * r; r = r * r * v * v; // sharp bright lines
        // water colour: light turquoise near the shore, deep blue in the middle
        a[o] = 70 - d * 62 + (1 - d) * 10; a[o + 1] = 205 - d * 105; a[o + 2] = 218 - d * 48;
        a[o + 3] = 120 + d * 105;
        c = r * (110 + (1 - d) * 60);
        b[o] = 215; b[o + 1] = 255; b[o + 2] = 255; b[o + 3] = c;
      }
    }
    E.wa.getContext('2d').putImageData(E.ida, 0, 0);
    E.wb.getContext('2d').putImageData(E.idb, 0, 0);
  }

  function drawFx() {
    var c = E.fxc, W = E.W, H = E.H, t = E.t, i, p;
    c.setTransform(E.dpr, 0, 0, E.dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    // sun glints on the surface
    for (i = 0; i < E.glint.length; i++) {
      p = E.glint[i]; var al = Math.pow(Math.max(0, Math.sin(t * 1.4 + p.ph)), 10) * 0.9;
      if (al < 0.04) continue;
      c.globalAlpha = al; c.fillStyle = '#fff';
      c.beginPath(); c.moveTo(p.x, p.y - 5); c.lineTo(p.x + 1.4, p.y - 1.4); c.lineTo(p.x + 5, p.y); c.lineTo(p.x + 1.4, p.y + 1.4); c.lineTo(p.x, p.y + 5); c.lineTo(p.x - 1.4, p.y + 1.4); c.lineTo(p.x - 5, p.y); c.lineTo(p.x - 1.4, p.y - 1.4); c.fill();
    }
    c.globalAlpha = 1;
    // bubbles
    c.lineWidth = 1.2;
    for (i = 0; i < E.bub.length; i++) {
      p = E.bub[i]; c.globalAlpha = Math.min(1, p.life) * 0.75;
      c.strokeStyle = '#fff'; c.fillStyle = 'rgba(255,255,255,.18)';
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.3); c.fill(); c.stroke();
    }
    // ripples on the surface
    for (i = 0; i < E.rip.length; i++) {
      p = E.rip[i]; c.globalAlpha = Math.max(0, p.a);
      c.strokeStyle = '#fff'; c.lineWidth = 2.2;
      c.beginPath(); c.ellipse(p.x, p.y, p.r, p.r * 0.82, 0, 0, 6.3); c.stroke();
      c.lineWidth = 1; c.globalAlpha = Math.max(0, p.a) * 0.6;
      c.beginPath(); c.ellipse(p.x, p.y, p.r * 0.7, p.r * 0.57, 0, 0, 6.3); c.stroke();
    }
    c.globalAlpha = 1;
    // food pellets
    for (i = 0; i < E.food.length; i++) {
      p = E.food[i];
      if (p.z > 1) continue; // still waiting above the water
      var rz = 4.6 * (1 + p.z * 1.6), yy = p.y - p.z * 70 + (p.z > 0 ? 0 : Math.sin(t * 2 + p.ph) * 0.8);
      var fa = p.z > 0 ? 1 : Math.min(1, p.life / 2.5);
      c.globalAlpha = fa * 0.3; c.fillStyle = '#000';
      c.beginPath(); c.ellipse(p.x + 2, p.y + 3, rz, rz * 0.6, 0, 0, 6.3); c.fill();
      c.globalAlpha = fa; c.fillStyle = p.col || '#9a5f2a'; c.strokeStyle = '#5a3412'; c.lineWidth = 1.4;
      c.beginPath(); c.arc(p.x, yy, rz, 0, 6.3); c.fill(); c.stroke();
      c.fillStyle = '#e0a45f'; c.beginPath(); c.arc(p.x - rz * 0.3, yy - rz * 0.3, rz * 0.35, 0, 6.3); c.fill();
    }
    c.globalAlpha = 1;
    // reactions: "!" when scared, hearts when happy
    E.fish.forEach(function (f) {
      if (f.mark > 0) {
        var a = Math.min(1, f.mark * 3), mx = f.x, my = f.y - f.w * 0.42 - (1.1 - f.mark) * 10;
        c.globalAlpha = a; c.fillStyle = '#fff'; c.strokeStyle = '#d33'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(mx, my, 11, 0, 6.3); c.fill(); c.stroke();
        c.fillStyle = '#d33'; c.font = '900 16px Nunito, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', mx, my + 1);
        c.globalAlpha = 1;
      }
    });
    c.font = '18px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (i = 0; i < E.hrt.length; i++) { p = E.hrt[i]; c.globalAlpha = Math.max(0, 1 - p.t / 1.3); c.fillText('💗', p.x, p.y); }
    c.globalAlpha = 1;
  }

  function frame(ts) {
    if (!E) return;
    E.raf = requestAnimationFrame(frame);
    var dt = Math.min(0.05, (ts - E.last) / 1000 || 0.016);
    E.last = ts; E.t += dt;
    if (E.box.clientWidth !== E.W || E.box.clientHeight !== E.H) { layout(); buildLilies(); }
    stepFish(dt); stepFx(dt);
    E.n++;
    if (!E.photo && E.n % 2 === 0) drawWater(); // water light at 30 frames per second is plenty
    drawFx();
  }

  // ---------- public ----------
  function mount(box, fishDefs, opts) {
    unmount();
    E = { box: box, fish: [], food: [], rip: [], bub: [], hrt: [], glint: [], t: 0, n: 0, last: performance.now(), ambT: 0.3, W: 0, H: 0, photo: !!(opts && opts.photo), view: opts && opts.view };
    box.innerHTML = '';
    if (!E.photo) {
      var floorWrap = el('div', 'layer', box); E.floor = svgEl('svg', { class: 'full' }, floorWrap);
      E.wa = el('canvas', 'full wcv', box);
    }
    E.sl = el('div', 'layer', box);
    E.fl = el('div', 'layer', box);
    if (!E.photo) {
      E.wb = el('canvas', 'full lcv', box);
      E.lil = svgEl('svg', { class: 'full lil' }, el('div', 'layer', box));
      E.shore = svgEl('svg', { class: 'full' }, el('div', 'layer', box));
    }
    E.fx = el('canvas', 'full touch', box); E.fxc = E.fx.getContext('2d');
    layout();
    buildLilies();
    for (var k = 0; k < 16; k++) E.glint.push({ x: rnd(E.wr.x0 + 10, E.wr.x1 - 10), y: rnd(E.wr.y0 + 10, E.wr.y1 - 10), ph: rnd(0, 6.3) });
    fishDefs.forEach(function (d, i) { E.fish.push(makeFish(i, d)); });
    E.fx.addEventListener('pointerdown', function (e) {
      var r = E.fx.getBoundingClientRect();
      scare(e.clientX - r.left, e.clientY - r.top);
    });
    E.raf = requestAnimationFrame(frame);
  }
  function unmount() {
    if (!E) return;
    cancelAnimationFrame(E.raf);
    var wr = E.wr;
    mem = E.fish.map(function (f) { return { fx: (f.x - wr.x0) / (wr.x1 - wr.x0), fy: (f.y - wr.y0) / (wr.y1 - wr.y0), vx: f.vx, vy: f.vy, face: f.face }; });
    E = null;
  }
  function drop(i) { mem.splice(i, 1); } // a fish left the pond
  w.Pond = { mount: mount, unmount: unmount, feed: feed, feedFish: feedFish, drop: drop, active: function () { return !!E; } };
})(window);
