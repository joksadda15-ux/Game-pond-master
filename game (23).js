// FILE PATH: /game.js  (put directly in the main page of repo: pond master (game repo), no folder)
// Pond Master - game screens. All coins / purchases are decided by the server (api-client.js).
// This file only draws the game and sends the player's taps to the server.
// The pond itself (water, fish, food) is in pond.js, texts in i18n.js, sounds in sound.js.
(function () {
  'use strict';

  // Popups (language, settings, withdraw, deposit, promo, feed): open in the MIDDLE of the screen, game colours, feed packets.
  // Kept here (not in style.css) so it works at once, with no old cached style.css.
  (function () { var s = document.createElement('style'); s.id = 'pm-pop-css'; s.textContent = "\n.modal{align-items:center;justify-content:center;padding:18px;background:#0a2a0c99;animation:pmfade .18s ease-out}\n.sheet{--ink:#3a2a14;--mute:#7a6a48;--card:#fff8e2;--cardb:#d9b97a;width:100%;max-width:400px;max-height:86%;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:18px 16px 16px;border-radius:26px;border:4px solid #c58a45;color:var(--ink);background:linear-gradient(#fff8e2,#f6e3b4);box-shadow:inset 0 3px 0 #fffbe9,0 6px 0 #8a5a22,0 18px 34px #0008;animation:pmpop .22s cubic-bezier(.2,1.2,.4,1)}\n.sheet h3{color:#2a6e12;text-align:center;text-shadow:0 2px 0 #fff9;margin:0 0 12px}\n.sheet .note{color:var(--mute)}\n@keyframes pmpop{from{transform:scale(.86);opacity:0}to{transform:scale(1);opacity:1}}\n@keyframes pmfade{from{opacity:0}to{opacity:1}}\n@media (prefers-reduced-motion:reduce){.modal,.sheet{animation:none}}\n.chips{gap:5px;margin-bottom:8px}\n.chip{background:linear-gradient(#fffdf2,#f3e2b6);border:3px solid #e2c88e;border-radius:16px;padding:5px 0 4px;box-shadow:0 3px 0 #c9a45f;gap:0;min-width:0}\n.chip .cbag{display:block;width:100%;height:46px}\n.chip .cbag svg{display:block;width:100%;height:100%}\n.chip b{font:400 15px var(--hf);color:#5a2e0a;margin-top:1px}\n.chip.on{border-color:#4aa81f;background:linear-gradient(#f2ffdc,#cdeea0);box-shadow:0 3px 0 #2f7a12,0 0 0 2px #b9ef86}\n.chip:active{transform:translateY(2px)}\n.fhint{color:#7a6a48;text-align:center}\n.fr{background:#fffbea;border-color:#e2c88e}\n"; document.head.appendChild(s); })();

  // Profile page styles live here so the page looks right even if style.css is old or cached
  (function () { var s = document.createElement('style'); s.id = 'pr-css'; s.textContent = "\n.pg.pr{min-height:100%;background:\n radial-gradient(ellipse 60px 22px at 14% 6%,#fff 0 98%,transparent),radial-gradient(ellipse 80px 26px at 22% 8%,#fff 0 98%,transparent),\n radial-gradient(ellipse 70px 22px at 88% 5%,#fff 0 98%,transparent),radial-gradient(ellipse 90px 26px at 78% 9%,#fff 0 98%,transparent),\n linear-gradient(#7fd0ff 0,#9adcff 70px,#27b6d6 130px,#1ea0c8 60%,#1a8fbe 100%)}\n.pr .prh{position:relative;padding:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 12px) 12px 6px;text-align:center}\n.pr .lf{position:absolute;top:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 6px);width:70px;height:80px;z-index:0}\n.pr .lf.l{left:4px}.pr .lf.r{right:4px;transform:scaleX(-1)}\n.pr .sign{position:relative;z-index:1;display:block;width:76%;margin:0 auto;padding:6px 10px 10px;border-radius:20px;border:3px solid #7a4514;background:repeating-linear-gradient(90deg,#0000 0,#0000 46px,#5a2e0a33 46px,#5a2e0a33 48px),linear-gradient(#f0a850,#d98a32 50%,#b86a1e);box-shadow:inset 0 3px 0 #ffd79a99,inset 0 -3px 0 #8a4a10aa,0 4px 0 #5a2e0a,0 8px 10px #0004}\n.pr .sign h1{margin:0;font:400 36px/1.05 var(--hf);color:#3fa8ff;-webkit-text-stroke:7px #fff;paint-order:stroke fill;text-shadow:0 3px 0 #1b4a9c;letter-spacing:.5px}\n.pr .sign p{margin:0;font:400 19px/1.1 var(--hf);color:#ffd62e;-webkit-text-stroke:5px #6a3a12;paint-order:stroke fill}\n.pr .prb{padding:10px 12px 20px}\n.pr .cd.warn{margin-bottom:10px}\n.pr .pcard{display:flex;align-items:center;gap:10px;background:linear-gradient(#fff,#eaf3fb);border:3px solid #cfe4f7;border-radius:26px;padding:12px 12px;margin-bottom:10px;box-shadow:0 3px 0 #1a6a9a44}\n.pr .pl{position:relative;flex:none;width:84px;height:84px}\n.pr .pav{width:84px;height:84px;border-radius:50%;border:4px solid #f3b81a;background:radial-gradient(#9fe7ff,#3a9fe0);display:grid;place-items:center;overflow:hidden;position:relative;box-shadow:0 0 0 3px #ffe38a}\n.pr .pav span{font:400 40px var(--hf);color:#fff;text-shadow:0 2px 0 #0b4f9a}\n.pr .pav img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}\n.pr .pen{position:absolute;right:-2px;bottom:0;width:30px;height:30px;border-radius:50%;background:#2a86e8;border:3px solid #fff;display:grid;place-items:center;font-style:normal}\n.pr .pen svg{width:14px;height:14px}\n.pr .pm{flex:1;min-width:0;padding-right:8px;border-right:2px solid #c9d9ea;line-height:1.2}\n.pr .pn2{display:block;font:400 26px/1.1 var(--hf);color:#1b3fa0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.pr .vip{display:inline-flex;align-items:center;gap:4px;margin:3px 0 5px;background:linear-gradient(#4aa8ff,#2272d8);color:#fff;border-radius:999px;padding:2px 12px 2px 8px;font:800 14px Nunito}\n.pr .jn{display:flex;align-items:center;gap:6px;color:#1b3fa0;font:800 14px Nunito}\n.pr .jn svg{flex:none}\n.pr .pv{flex:none;width:88px;display:flex;flex-direction:column;align-items:center;text-align:center;color:#1f8a2a;font:400 17px/1.05 var(--hf)}\n.pr .pv b{font-weight:400;margin-top:3px}\n.pr .bal{display:flex;gap:10px;margin-bottom:10px}\n.pr .bx{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border-radius:24px;padding:10px 8px;border:3px solid #fff;box-shadow:0 4px 0 #0003}\n.pr .bx>svg{flex:none;width:min(58px,12vw);height:min(58px,12vw)}\n.pr .bx.gd{background:linear-gradient(#ffeb8a,#ffd24d 55%,#f7bd2a);border-color:#fff3b8}\n.pr .bx.pd{background:linear-gradient(#a8e4ff,#58bff5 55%,#2f9ae0);border-color:#d4f0ff}\n.pr .bx span{display:block;min-width:0;line-height:1.05;flex:1;text-align:center}\n.pr .bx small{display:block;font:400 18px var(--hf);color:#8a5a12}.pr .bx.pd small{color:#0f5a9a}\n.pr .bx b{display:block;font:400 min(40px,7.6vw)/1.1 var(--hf);color:#4a2c08;overflow:hidden;text-overflow:ellipsis}.pr .bx.pd b{color:#0b2f6a}\n.pr .bx em{display:block;font:400 16px var(--hf);font-style:normal;color:#c26a0a}.pr .bx.pd em{color:#0f6ab8}\n.pr .acts{display:flex;gap:8px;margin-bottom:10px}\n.pr .ab{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:2px;border:3px solid #fff;border-radius:22px;padding:8px 3px;font:400 17px var(--hf);color:#fff;text-shadow:0 2px 0 #0007,0 0 4px #0005;cursor:pointer;box-shadow:0 5px 0 #0004}\n.pr .ab:active{transform:translateY(4px);box-shadow:0 1px 0 #0004}\n.pr .ab svg{width:30px;height:30px;flex:none}.pr .ab span{min-width:0;overflow:visible;white-space:nowrap}\n.pr .ab.pu{background:linear-gradient(#b184ff,#6a2fe0)}.pr .ab.gr{background:linear-gradient(#7ff040,#2fc01a)}.pr .ab.bl{background:linear-gradient(#59c3ff,#1e7fe0)}\n.pr .hbox{border-radius:24px;overflow:hidden;margin-bottom:10px;border:3px solid #2f9a2a;background:#fffaf0;box-shadow:0 4px 0 #0003}\n.pr .hhd{display:flex;align-items:center;gap:8px;background:linear-gradient(#37b52b,#1f8f1a);padding:6px 10px;color:#fff}\n.pr .hhd b{font:400 27px var(--hf);text-shadow:0 2px 0 #0a5a0a;flex:1}\n.pr .hhd button{border:0;background:linear-gradient(#4de03a,#22b81a);color:#fff;font:400 16px var(--hf);border-radius:999px;padding:4px 12px;cursor:pointer;box-shadow:0 2px 0 #0a5a0a;display:flex;align-items:center;gap:4px}\n.pr .hbd{padding:0 14px}\n.pr .hr{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:2px solid #efe6cf}.pr .hr:last-child{border:0}\n.pr .hi{flex:none;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-style:normal}.pr .hi svg{width:34px;height:34px}\n.pr .hi.hdp{background:#dff0ff}.pr .hi.hwd{background:#e2f7d4}\n.pr .ht{flex:1;min-width:0;line-height:1.2}.pr .ht b{display:block;font:800 19px Nunito;color:#1b3fa0}.pr .ht small{display:block;color:#7a8a99;font:800 14px Nunito;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.pr .hv{flex:none;text-align:right;line-height:1.2}.pr .hv b{display:block;font:400 20px var(--hf)}.pr .pos{color:#1f9a2a}.pr .neg{color:#e03030}\n.pr .bdg2{display:inline-block;margin-top:2px;border-radius:999px;padding:1px 10px;font:800 12px Nunito;color:#fff}\n.pr .bdg2.ok{background:#2fb83a}.pr .bdg2.no{background:#e04040}.pr .bdg2.wt{background:#f0a30a}\n.pr .hnone{text-align:center;color:#7a8a99;padding:18px 0;font:800 15px Nunito}\n.pr .menu{background:linear-gradient(#fff,#eef4fb);border:3px solid #cfe4f7;border-radius:24px;padding:2px 14px;box-shadow:0 4px 0 #0003}\n.pr .menu button{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;border-bottom:2px solid #dfe8f2;padding:9px 0;cursor:pointer;font:400 22px var(--hf);color:#1b3fa0;text-align:left}\n.pr .menu button:last-child{border:0}.pr .menu button i{flex:none;width:40px;display:grid;place-items:center;font-style:normal}.pr .menu button span{flex:1}\n.pr .chs{margin-top:10px;background:linear-gradient(#fff,#eef4fb);border:3px solid #cfe4f7;border-radius:24px;padding:10px 12px 12px;box-shadow:0 4px 0 #0003}\n.pr .chs>b{display:block;font:400 22px var(--hf);color:#1b3fa0;margin:0 0 8px 2px}\n.pr .chb{display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:18px;padding:9px 12px;margin-bottom:8px;cursor:pointer;color:#fff;font:400 19px var(--hf);text-align:left;text-shadow:0 2px 0 #0005;box-shadow:0 4px 0 #0003}\n.pr .chb:last-child{margin-bottom:0}.pr .chb:active{transform:translateY(3px);box-shadow:0 1px 0 #0003}\n.pr .chb i{font-style:normal;font-size:26px;width:34px;text-align:center}.pr .chb span{flex:1}.pr .chb svg path{stroke:#fff}\n.pr .chb.k1{background:linear-gradient(#59c3ff,#1e7fe0)}.pr .chb.k2{background:linear-gradient(#7ff040,#2fc01a)}.pr .chb.k3{background:linear-gradient(#b184ff,#6a2fe0)}.pr .chb.k4{background:linear-gradient(#ffd45a,#f0a30a)}\n.note{color:var(--mute);font-size:14px}\n"; document.head.appendChild(s); })();

  // Shop page styles (Fish + Feed tabs) live here, same idea as the Profile / Tasks pages
  (function () { var s = document.createElement('style'); s.id = 'sh-css'; s.textContent = "\n.pg.sh{min-height:100%;position:relative;overflow:hidden;background:radial-gradient(ellipse 70px 24px at 12% 4%,#fffc 0 98%,#0000),radial-gradient(ellipse 90px 26px at 30% 7%,#fffc 0 98%,#0000),radial-gradient(ellipse 80px 24px at 70% 3%,#fffc 0 98%,#0000),linear-gradient(#5cc8ff 0,#35b2f0 150px,#1f93d6 45%,#177fb8 100%)}\n.sh .top{position:relative;height:auto;min-height:132px;padding:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 8px) 10px 30px}\n.sh .mas{position:absolute;left:6px;top:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 14px);width:84px;z-index:2;filter:drop-shadow(0 3px 0 #0003)}\n.sh .mas img{width:100%;display:block;transform:rotate(-8deg)}\n.sh .mas i{position:absolute;left:-4px;right:-4px;bottom:-6px;height:16px;border-radius:50%;background:radial-gradient(#fffd,#fff0 70%)}\n.sh .sign{position:relative;z-index:1;width:56%;min-width:170px;box-sizing:border-box;margin:4px auto 0;text-align:center;padding:4px 8px 24px;border-radius:18px;border:3px solid #6a3a10;background:repeating-linear-gradient(90deg,#0000 0,#0000 40px,#5a2e0a33 40px,#5a2e0a33 42px),linear-gradient(#f2ad57,#d98a32 55%,#b8691d);box-shadow:inset 0 3px 0 #ffd79a99,inset 0 -3px 0 #8a4a10aa,0 4px 0 #5a2e0a,0 8px 10px #0004}\n.sh .sign h1{margin:0;font:400 38px/1.05 var(--hf);color:#fff;-webkit-text-stroke:7px #1b4a9c;paint-order:stroke fill;text-shadow:0 3px 0 #1b4a9c;letter-spacing:.5px}\n.sh .sign h1 b{font-weight:400;color:#ffd62e;-webkit-text-stroke:7px #1b4a9c}\n.sh .sign h1.two{font-size:32px}\n.sh .sign .rbn{position:absolute;left:-4%;right:-4%;bottom:-16px;padding:4px 6px;border-radius:14px;border:3px solid #6a3a10;background:linear-gradient(#c98a45,#a96a28);color:#fff3cf;font:400 12px/1.15 var(--hf);text-shadow:0 2px 0 #3a1f08;box-shadow:0 3px 0 #4a2a0c}\n.sh .lf{position:absolute;top:-12px;width:34px;height:34px}.sh .lf.l{left:6px}.sh .lf.r{right:6px;transform:scaleX(-1)}\n.sh .x{position:absolute;right:10px;top:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 10px);z-index:3;width:42px;height:42px;border-radius:50%;border:3px solid #fff;background:radial-gradient(#ff6a5a,#d81f1f);box-shadow:0 3px 0 #7a0e0e;padding:0;cursor:pointer;display:grid;place-items:center}\n.sh .x svg{width:20px;height:20px}\n.sh .hs{position:absolute;right:6px;top:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 58px);width:70px;z-index:1}\n.sh .cur{display:flex;gap:10px;padding:2px 12px 10px}\n.sh .cpl{flex:1;min-width:0;display:flex;align-items:center;gap:8px;background:linear-gradient(#24478a,#16306a);border:3px solid #0f2552;border-radius:999px;padding:4px 5px 4px 10px;color:#fff;box-shadow:0 3px 0 #0004,inset 0 2px 0 #ffffff26}\n.sh .cpl img{height:32px;width:auto;flex:none;filter:drop-shadow(0 2px 0 #0004)}\n.sh .cpl b{flex:1;min-width:0;font:400 23px var(--hf);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.sh .cpl b small{font:400 15px var(--hf);color:#bfe3ff;margin-right:6px}\n.sh .cpl button{flex:none;width:32px;height:32px;border-radius:50%;border:2px solid #fff;padding:0;cursor:pointer;font:400 24px/1 var(--hf);color:#fff;text-shadow:0 2px 0 #0005;background:linear-gradient(#ffc24a,#f0870a);box-shadow:0 2px 0 #0004}\n.sh .cpl.g2 button{background:linear-gradient(#7cf04a,#27b214)}\n.sh .stab{display:flex;gap:4px;margin:0 12px 12px;padding:4px;border-radius:999px;background:linear-gradient(#1b3f86,#12295f);border:3px solid #0f2552;box-shadow:0 3px 0 #0004;position:relative}\n.sh .stab button{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:999px;padding:9px 6px;background:none;color:#fff;font:400 22px var(--hf);text-shadow:0 2px 0 #0a1c44;cursor:pointer;position:relative}\n.sh .stab button svg{width:34px;height:24px;flex:none}\n.sh .stab button.on{background:linear-gradient(#ffe75a,#ffbe1a);color:#6a3a0a;text-shadow:0 2px 0 #fff8;box-shadow:inset 0 0 0 2px #fff3a8,0 2px 0 #b57a00}\n.sh .stab button.on::after{content:\"\";position:absolute;left:50%;bottom:-13px;margin-left:-9px;border:9px solid transparent;border-top-color:#ffbe1a;border-bottom:0}\n.sh .lst{padding:6px 12px 22px}\n.sh .sc{display:flex;flex-wrap:wrap;align-items:center;gap:10px;background:linear-gradient(#fff9e8,#fbefd0);border:3px solid #fff6d8;border-radius:26px;padding:10px 10px 10px 10px;margin-bottom:12px;box-shadow:0 4px 0 #0a4a7a66,0 0 0 2px #e6c986}\n.sh .tl{flex:none;width:92px;height:92px;border-radius:18px;border:3px solid #7fd6ff;display:grid;place-items:center;position:relative;overflow:hidden;background:radial-gradient(ellipse at 20% 100%,#3fb85a55 0 18%,#0000 19%),radial-gradient(ellipse at 85% 100%,#3fb85a55 0 16%,#0000 17%),linear-gradient(#52d2f2,#1f8fd8)}\n.sh .tl img{width:88%;position:relative;z-index:1;filter:drop-shadow(0 3px 2px #0a3a6a55)}\n.sh .tl.bg{background:linear-gradient(#fff,#f5ead0);border-color:#f0dcae}\n.sh .tl.bg svg{width:104%;height:104%}\n.sh .sm{flex:1;min-width:0;line-height:1.15}\n.sh .sm h3{margin:0 0 5px;font:400 23px/1.05 var(--hf);color:#14407a;overflow:hidden;text-overflow:ellipsis}\n.sh .pl2{display:inline-block;white-space:nowrap;background:linear-gradient(#d4f8b0,#b3ec86);color:#1d7a1d;border-radius:999px;padding:2px 12px;font:800 14px Nunito;border:2px solid #fff9}\n.sh .pl2.b{background:linear-gradient(#e1f0ff,#c6e0fa);color:#1d4f8f;display:inline-flex;align-items:center;gap:5px}\n.sh .pl2.b svg{width:17px;height:17px}\n.sh .pl2.s{background:#fff;color:#7a5a20;margin-left:4px}\n.sh .sv{margin-top:4px;color:#5c7893;font:800 16px Nunito}\n.sh .sr{flex:none;width:34%;max-width:140px;align-self:stretch;border-left:2px solid #e6d3a3;padding-left:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}\n.sh .sr .pr2{display:flex;align-items:center;gap:6px;font:400 26px var(--hf);color:#6b3a0c;white-space:nowrap}\n.sh .sr .pr2 img{height:30px;width:auto}\n.sh .bz{width:100%;display:flex;align-items:center;justify-content:center;gap:6px;border:3px solid #fff;border-radius:16px;padding:7px 8px;cursor:pointer;color:#fff;font:400 24px var(--hf);text-shadow:0 2px 0 #0b5a0b,0 0 4px #0b5a0b;background:linear-gradient(#86ee4a,#27b214);box-shadow:0 4px 0 #17700a}\n.sh .bz:active{transform:translateY(3px);box-shadow:0 1px 0 #17700a}\n.sh .bz svg{width:26px;height:26px;flex:none}\n.sh .bz[disabled]{filter:grayscale(.85);opacity:.7}\n.sh .qt{display:flex;align-items:center;gap:8px;margin-top:6px}\n.sh .qt button{width:32px;height:32px;border-radius:50%;border:2px solid #fff;background:linear-gradient(#5fc0ff,#1e86d8);color:#fff;font:400 22px/1 var(--hf);cursor:pointer;box-shadow:0 2px 0 #0a4a8a;padding:0}\n.sh .qt span{min-width:42px;text-align:center;background:#fff;color:#14407a;border-radius:999px;padding:3px 10px;font:400 19px var(--hf);border:2px solid #cfe4f7}\n.sh .sx{flex:1 1 100%;border-top:2px dashed #e6d3a3;padding-top:8px;color:#6f7f5a;font:800 13px Nunito}\n.sh .sx .row{display:flex;align-items:center;gap:8px;margin-top:6px}\n.sh .sx .wb{flex:none;border:3px solid #fff;border-radius:14px;padding:5px 12px;cursor:pointer;color:#fff;font:400 16px var(--hf);background:linear-gradient(#ffd45a,#f0a30a);text-shadow:0 2px 0 #b06f00;box-shadow:0 3px 0 #b06f00}\n.sh .sx .wb[disabled]{filter:grayscale(.85);opacity:.6}\n.sh .sr .wb{width:100%;border:3px solid #fff;border-radius:16px;padding:6px 4px;cursor:pointer;color:#fff;font:400 17px var(--hf);background:linear-gradient(#ffd45a,#f0a30a);text-shadow:0 2px 0 #b06f00;box-shadow:0 3px 0 #b06f00}\n.sh .sr .wb[disabled]{filter:grayscale(.85);opacity:.6}\n.sh .sr .wi{font:800 11px/1.15 Nunito,sans-serif;color:#6f7f5a;text-align:center}\n"; document.head.appendChild(s); })();

  // Refer Friends page styles live here (same idea as the Shop / Profile pages)
  (function () { var s = document.createElement('style'); s.id = 'rf-css'; s.textContent = "\n.pg.rf{min-height:100%;background:radial-gradient(ellipse 70px 22px at 10% 3%,#fffd 0 98%,#0000),radial-gradient(ellipse 90px 24px at 34% 6%,#fffd 0 98%,#0000),radial-gradient(ellipse 80px 22px at 82% 3%,#fffd 0 98%,#0000),linear-gradient(#59c3ff 0,#9ad9ff 150px,#8fdc6a 270px,#52bb3f 55%,#3aa338 100%);position:relative;overflow:hidden}\n.rf .top{position:relative;height:auto;min-height:150px;padding:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 8px) 10px 30px}\n.rf .mas{position:absolute;left:4px;top:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 12px);width:92px;z-index:2;filter:drop-shadow(0 3px 0 #0003)}\n.rf .mas img{width:100%;display:block;transform:rotate(-8deg)}.rf .mas i{position:absolute;left:-6px;right:-6px;bottom:-6px;height:16px;border-radius:50%;background:radial-gradient(#fffd,#fff0 70%)}\n.rf .gf{position:absolute;right:6px;top:calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px) + 30px);width:78px;z-index:2;filter:drop-shadow(0 3px 0 #0003)}\n.rf .sign{position:relative;z-index:1;width:56%;min-width:170px;box-sizing:border-box;margin:8px auto 0;text-align:center;padding:2px 8px 26px;border-radius:18px;border:3px solid #6a3a10;background:repeating-linear-gradient(90deg,#0000 0,#0000 40px,#5a2e0a33 40px,#5a2e0a33 42px),linear-gradient(#f2ad57,#d98a32 55%,#b8691d);box-shadow:inset 0 3px 0 #ffd79a99,inset 0 -3px 0 #8a4a10aa,0 4px 0 #5a2e0a,0 8px 10px #0004}\n.rf .sign h1{margin:0;font:400 30px/1 var(--hf);color:#4aa8ff;-webkit-text-stroke:7px #fff;paint-order:stroke fill;text-shadow:0 3px 0 #1b4a9c}\n.rf .sign h1 b{display:block;font-weight:400;font-size:36px;color:#ffd62e;-webkit-text-stroke:7px #6a3a12;text-shadow:0 3px 0 #6a3a12}\n.rf .sign .rbn{position:absolute;left:-8%;right:-8%;bottom:-16px;padding:4px 6px;border-radius:14px;border:3px solid #6a3a10;background:linear-gradient(#c98a45,#a96a28);color:#fff3cf;font:400 12px/1.15 var(--hf);text-shadow:0 2px 0 #3a1f08;box-shadow:0 3px 0 #4a2a0c}\n.rf .lf{position:absolute;top:-12px;width:32px;height:32px}.rf .lf.l{left:4px}.rf .lf.r{right:4px;transform:scaleX(-1)}\n.rf .crn{position:absolute;left:8%;top:-22px;width:38px;transform:rotate(-14deg)}\n.rf .bd2{padding:0 12px 20px}\n.rf .rib{position:relative;z-index:1;width:64%;margin:0 auto -14px;text-align:center;padding:5px 8px;border-radius:14px;border:3px solid #6a3a10;background:linear-gradient(#c98a45,#9a5f22);color:#fff;font:400 19px var(--hf);text-shadow:0 2px 0 #3a1f08;box-shadow:0 3px 0 #4a2a0c}\n.rf .box{background:linear-gradient(#fff9e8,#fbefd0);border:3px solid #fff6d8;border-radius:24px;padding:10px;margin-bottom:10px;box-shadow:0 4px 0 #0a4a2a55,0 0 0 2px #e6c986}\n.rf .lk{display:flex;align-items:center;gap:8px;padding-top:12px}\n.rf .lkb{flex:1;min-width:0;display:flex;align-items:center;gap:8px;border:2px dashed #8fcdf0;border-radius:16px;background:#f3faff;padding:6px 8px}\n.rf .lkb i{flex:none;width:34px;height:34px;border-radius:50%;background:linear-gradient(#59c3ff,#1e7fe0);display:grid;place-items:center}.rf .lkb i svg{width:20px;height:20px}\n.rf .lkb span{flex:1;min-width:0;word-break:break-all;font:800 14px/1.2 Nunito;color:#14407a}\n.rf .cpb{flex:none;display:flex;align-items:center;gap:4px;border:3px solid #fff;border-radius:16px;padding:9px 12px;cursor:pointer;color:#fff;font:400 20px var(--hf);text-shadow:0 2px 0 #0a3f8f;background:linear-gradient(#59b8ff,#1e6fe0);box-shadow:0 4px 0 #0f4aa8}\n.rf .cpb:active,.rf .shb:active{transform:translateY(3px)}.rf .cpb svg{width:22px;height:22px}\n.rf .two{display:flex;gap:10px;margin-bottom:10px}\n.rf .tile2{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border-radius:22px;padding:8px 10px;border:3px solid #f0b83a;background:linear-gradient(#fff6d6,#fde8a8);box-shadow:0 4px 0 #0a4a2a55}\n.rf .tile2.bl{border-color:#7fc4f0;background:linear-gradient(#e8f6ff,#c6e6fb)}\n.rf .tile2 img{height:52px;width:auto;flex:none}.rf .tile2 div{flex:1;text-align:center;line-height:1}\n.rf .tile2 b{display:block;font:400 38px var(--hf);color:#14233a}.rf .tile2 small{font:800 13px Nunito;color:#14407a}\n.rf .earn{display:flex;align-items:center;padding:8px 10px}\n.rf .earn>div{flex:1;min-width:0;display:flex;align-items:center;gap:8px}.rf .earn>div+div{border-left:2px solid #e6d3a3;padding-left:10px}\n.rf .earn svg{flex:none;width:56px;height:56px}\n.rf .earn span{flex:1;text-align:center;line-height:1.05;min-width:0}.rf .earn small{display:block;font:800 14px Nunito;color:#14407a}\n.rf .earn b{font:400 29px var(--hf);color:#b8560a}.rf .earn b em{font:400 20px var(--hf);font-style:normal}\n.rf .cm{margin:-2px 0 10px;text-align:center;font:800 13px Nunito;color:#fff;text-shadow:0 1px 0 #0a4a2a,0 0 3px #0a4a2a}\n.rf .shb{width:100%;display:flex;align-items:center;justify-content:center;gap:12px;border:3px solid #fff;border-radius:999px;padding:12px 10px;margin-bottom:14px;cursor:pointer;color:#fff;font:400 28px var(--hf);text-shadow:0 2px 0 #0b5a0b,0 0 5px #0b5a0b;background:linear-gradient(#86ee4a,#27b214);box-shadow:0 5px 0 #17700a,0 8px 10px #0003}\n.rf .shb svg{width:38px;height:38px;flex:none}\n.rf .rtab{display:inline-flex;align-items:center;gap:8px;margin-left:6px;padding:7px 26px 7px 12px;border-radius:16px 22px 0 0;background:linear-gradient(#37b52b,#1f8f1a);color:#fff;font:400 22px var(--hf);text-shadow:0 2px 0 #0a5a0a;border:3px solid #fff;border-bottom:0;position:relative;top:3px;z-index:1}\n.rf .rtab svg{width:26px;height:26px}.rf .rtab small{font:800 12px Nunito;opacity:.85;text-shadow:none}\n.rf .rl{background:linear-gradient(#fff9e8,#fbefd0);border:3px solid #fff6d8;border-radius:0 24px 24px 24px;padding:2px 12px;box-shadow:0 4px 0 #0a4a2a55,0 0 0 2px #e6c986}\n.rf .rr{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:2px solid #efdcae}.rf .rr:last-child{border:0}\n.rf .av{flex:none;width:54px;height:54px;border-radius:50%;border:3px solid #fff;display:grid;place-items:center;color:#fff;font:400 26px var(--hf);text-shadow:0 2px 0 #0004;box-shadow:0 0 0 2px #9bd6f5}\n.rf .rm{flex:1;min-width:0;line-height:1.2}.rf .rm b{display:block;font:800 19px Nunito;color:#14407a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rf .rm small{display:block;font:800 14px Nunito;color:#8a7a5a}\n.rf .rp{flex:none;display:flex;flex-direction:column;gap:4px;align-items:flex-end}\n.rf .gp{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 8px 3px 12px;border:2px solid #fff;color:#fff;font:400 18px var(--hf);text-shadow:0 2px 0 #0b5a0b;background:linear-gradient(#4de03a,#1f9a1a);box-shadow:0 2px 0 #0a5a0a}\n.rf .gp img{height:22px;width:auto}.rf .gp.b{background:linear-gradient(#59b8ff,#1e6fe0);text-shadow:0 2px 0 #0a3f8f;box-shadow:0 2px 0 #0f4aa8;font-size:15px}\n.rf .none{text-align:center;padding:18px 6px;font:800 15px Nunito;color:#8a7a5a}\n"; document.head.appendChild(s); })();

  // Withdraw page + buy animation + "Congratulations" window styles live here (same idea as the other pages)
  (function () {
    var c = [
      '.sheet.wdx{max-width:440px;max-height:94%;padding:20px 18px 16px;border-radius:30px}',
      '.wdx .wdh{text-align:center;margin:-2px 0 12px}',
      '.wdx .wdi{width:84px;height:84px;margin:0 auto 6px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(#fff6c8,#ffd45a);border:4px solid #fff;box-shadow:0 0 0 3px #e9b44a,0 6px 0 #b8801f}',
      '.wdx .wdi svg{width:54px;height:54px}',
      '.wdx .wdh h3{margin:0;font:400 32px/1.05 var(--hf);color:#2a6e12;text-shadow:0 2px 0 #fff9}',
      '.wdx .wdh p{margin:6px 0 0;font:800 13px/1.3 Nunito,sans-serif;color:#7a6a48}',
      '.wdx .wdbal{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:12px 14px;border-radius:24px;border:3px solid #d4f0ff;background:linear-gradient(#a8e4ff,#58bff5 55%,#2f9ae0);box-shadow:0 4px 0 #1b6aa8}',
      '.wdx .wdbal img{width:52px;height:52px;flex:none}',
      '.wdx .wdbal div{flex:1;min-width:0;line-height:1.1;text-align:center}',
      '.wdx .wdbal small{display:block;font:400 18px var(--hf);color:#0f5a9a}',
      '.wdx .wdbal b{display:block;font:400 40px/1.05 var(--hf);color:#0b2f6a;overflow:hidden;text-overflow:ellipsis}',
      '.wdx .wdbal em{display:block;font:400 17px var(--hf);font-style:normal;color:#0f6ab8}',
      '.wdx .wdl{display:block;margin:12px 4px 5px;font:400 19px var(--hf);color:#8a5a12}',
      '.wdx .wdr{display:flex;gap:8px;align-items:center}',
      '.wdx .inp{height:56px;padding:0 16px;font-size:17px;border-radius:18px;border:3px solid #e2c88e;background:#fff}',
      '.wdx .inp:focus{outline:0;border-color:#4aa81f;box-shadow:0 0 0 3px #b9ef8688}',
      '.wdx .wdp{flex:none;height:56px;padding:0 16px;border:3px solid #fff;border-radius:18px;cursor:pointer;color:#fff;font:400 19px var(--hf);text-shadow:0 2px 0 #0a3f8f;background:linear-gradient(#59b8ff,#1e6fe0);box-shadow:0 4px 0 #0f4aa8}',
      '.wdx .wdp:active,.wdx .wdq button:active{transform:translateY(3px)}',
      '.wdx .wdq{display:flex;gap:8px;margin-top:8px}',
      '.wdx .wdq button{flex:1;padding:9px 4px;border:3px solid #fff;border-radius:16px;cursor:pointer;color:#7a4a00;font:400 18px var(--hf);background:linear-gradient(#ffe27a,#f5a817);box-shadow:0 3px 0 #b06f00}',
      '.wdx .wdg{margin:14px 0 0;padding:11px 12px;border-radius:18px;text-align:center;background:#e9f9d8;border:2px dashed #7fcf4a;font:800 15px Nunito,sans-serif;color:#2a6e12}',
      '.wdx .wdg b{font:400 22px var(--hf)}',
      '.wdx .bt.wdgo{width:100%;margin-top:14px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:30px;padding:14px 10px;border-radius:24px;border:3px solid #fff;box-shadow:0 6px 0 #b06f00}',
      '.wdx .bt.wdgo svg{width:38px;height:38px;flex:none}',
      '.wdx .wdn{margin-top:10px;text-align:center;font:800 12.5px/1.35 Nunito,sans-serif;color:#7a6a48}',
      '.wdx .wdw{margin:0 0 12px;padding:9px 12px;border-radius:14px;background:#fff1c9;border:2px solid #f0c75a;font:800 13px Nunito,sans-serif;color:#7a4a00;text-align:center}',
      /* buy successful: small pop in the middle of the screen */
      '.bfx{position:absolute;inset:0;z-index:70;display:grid;place-items:center;pointer-events:none}',
      '.bfc{position:relative;min-width:210px;padding:16px 26px 14px;border-radius:28px;text-align:center;background:linear-gradient(#fffdf0,#f6e3b4);border:4px solid #c58a45;box-shadow:inset 0 3px 0 #fffbe9,0 6px 0 #8a5a22,0 18px 30px #0007;animation:bfpop 1.45s cubic-bezier(.2,1.3,.4,1) both}',
      '.bfb{width:78px;height:78px;margin:0 auto -6px;animation:bfhop .6s .15s ease-out both}.bfb svg{width:100%;height:100%;display:block}',
      '.bfk{position:absolute;left:50%;top:-22px;width:46px;height:46px;margin-left:-23px;filter:drop-shadow(0 3px 0 #1b6a0e);animation:bfck .45s .1s cubic-bezier(.2,1.6,.4,1) both}.bfk svg{width:100%;height:100%;display:block}',
      '.bfc b{display:block;margin-top:6px;font:400 25px/1.05 var(--hf);color:#2a6e12;text-shadow:0 2px 0 #fff9}',
      '.bfc span{display:block;margin-top:3px;font:800 15px Nunito,sans-serif;color:#7a5a20}',
      '.bfs{position:absolute;font-size:22px;animation:bfst 1.1s ease-out both}',
      '@keyframes bfpop{0%{transform:scale(.4) translateY(30px);opacity:0}18%{transform:scale(1.08) translateY(0);opacity:1}28%{transform:scale(1)}80%{transform:scale(1);opacity:1}100%{transform:scale(.9) translateY(-34px);opacity:0}}',
      '@keyframes bfhop{0%{transform:scale(.3) rotate(-20deg)}60%{transform:scale(1.15) rotate(6deg)}100%{transform:scale(1) rotate(0)}}',
      '@keyframes bfck{from{transform:scale(0) rotate(-90deg)}to{transform:scale(1) rotate(0)}}',
      '@keyframes bfst{0%{transform:translateY(0) scale(.3);opacity:0}30%{opacity:1}100%{transform:translateY(-70px) scale(1.1);opacity:0}}',
      /* new fish: big Congratulations window */
      '.modal.cgm{z-index:60;align-items:center;justify-content:center;padding:18px;background:#0a2a0ccc}',
      '.cgc{position:relative;width:100%;max-width:380px}',
      '.cgf{position:absolute;inset:-60px -18px;overflow:hidden;pointer-events:none}',
      '.cgf i{position:absolute;top:-16px;width:10px;height:16px;border-radius:3px;animation:cgfall linear infinite}',
      '.cgs{position:relative;overflow:hidden;text-align:center;padding:26px 18px 20px;border-radius:32px;border:5px solid #c58a45;background:linear-gradient(#fffbe9,#f6e3b4);box-shadow:inset 0 3px 0 #fffbe9,0 7px 0 #8a5a22,0 20px 40px #000a;animation:cgin .5s cubic-bezier(.2,1.3,.4,1) both}',
      '.cgr{position:absolute;left:50%;top:70px;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;background:repeating-conic-gradient(#ffe27a55 0 12deg,#0000 12deg 30deg);animation:cgspin 14s linear infinite;pointer-events:none}',
      '.cgfish{position:relative;width:150px;height:150px;margin:0 auto 4px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(#9fe7ff,#3a9fe0);border:5px solid #fff;box-shadow:0 0 0 4px #f3b81a,0 8px 0 #0b4f9a55;animation:cgbob 1.6s ease-in-out infinite alternate}',
      '.cgfish img{width:118px;height:auto;display:block;filter:drop-shadow(0 4px 2px #0a3a6a66)}',
      '.cgs h2{position:relative;margin:10px 0 4px;font:400 36px/1.05 var(--hf);color:#ffd62e;-webkit-text-stroke:7px #6a3a12;paint-order:stroke fill;text-shadow:0 3px 0 #6a3a12}',
      '.cgs p{position:relative;margin:4px 0 8px;font:400 24px/1.15 var(--hf);color:#1b3fa0}',
      '.cgown{position:relative;display:inline-block;margin-bottom:14px;padding:3px 14px;border-radius:999px;background:linear-gradient(#d4f8b0,#b3ec86);color:#1d7a1d;font:800 14px Nunito,sans-serif;border:2px solid #fff9}',
      '.cgs .bt{position:relative;width:100%;font-size:28px;padding:13px;border-radius:22px;border:3px solid #fff}',
      '@keyframes cgin{from{transform:scale(.5) translateY(40px);opacity:0}to{transform:scale(1);opacity:1}}',
      '@keyframes cgspin{to{transform:rotate(360deg)}}',
      '@keyframes cgbob{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-8px) rotate(3deg)}}',
      '@keyframes cgfall{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(560px) rotate(540deg);opacity:.9}}',
      '.cgem{font-size:84px;line-height:1;animation:cgbob 1.6s ease-in-out infinite alternate,cgpop .7s cubic-bezier(.2,1.6,.4,1) both}',
      '.cgrw{position:relative;margin:2px 0 10px;font:400 42px/1.05 var(--hf);color:#2a6e12;-webkit-text-stroke:6px #fff;paint-order:stroke fill;text-shadow:0 3px 0 #fff9;animation:cgpop .7s .15s cubic-bezier(.2,1.6,.4,1) both}',
      '@keyframes cgpop{from{transform:scale(0)}to{transform:scale(1)}}',
      '@media (prefers-reduced-motion:reduce){.cgem,.cgrw,.bfc,.bfb,.bfk,.bfs,.cgs,.cgr,.cgfish,.cgf i{animation:none}}'
    ].join('\n');
    var el = document.createElement('style'); el.id = 'fx-css'; el.textContent = c; document.head.appendChild(el);
  })();

  // Tasks page styles live here too (same idea as the Profile page above)
  (function () {
    var c = [
      '.tkp{--tk-top:var(--tk-js,calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px)));height:100%;display:flex;flex-direction:column;overflow:hidden;position:relative;background:linear-gradient(#9adcff 0,#4fb6f6 170px,#2093e6 460px,#1573cb 100%)}',
      '.tkh{position:relative;flex:none;height:calc(150px + var(--tk-top));overflow:hidden;background:radial-gradient(ellipse 60px 20px at 12% 22%,#fff 0 98%,transparent),radial-gradient(ellipse 80px 24px at 24% 30%,#fff 0 98%,transparent),radial-gradient(ellipse 70px 20px at 88% 16%,#fff 0 98%,transparent),radial-gradient(ellipse 90px 24px at 76% 26%,#fff 0 98%,transparent)}',
      '.tkh::after{content:"";position:absolute;left:-12%;right:-12%;bottom:-34px;height:78px;border-radius:50%;background:radial-gradient(#7fdc55,#3f9a27 70%);box-shadow:0 -4px 0 #a6ee7a}',
      '.tfish{position:absolute;left:0;top:calc(34px + var(--tk-top));width:24%;z-index:2;animation:tfl 2.8s ease-in-out infinite alternate}',
      '.tfish img{width:100%;display:block;filter:drop-shadow(0 4px 2px #0a4a8a55)}',
      '.tspl{position:absolute;left:8%;right:8%;bottom:-10px;height:16px;border-radius:50%;background:radial-gradient(#fff,#a6e4ff 60%,transparent 70%);opacity:.9}',
      '@keyframes tfl{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-7px) rotate(3deg)}}',
      '.tsign{position:absolute;left:53%;top:calc(14px + var(--tk-top));width:54%;transform:translateX(-50%);text-align:center;z-index:3}',
      '.tsign em{position:absolute;left:14%;top:-20px;font-style:normal;font-size:28px;transform:rotate(-14deg);filter:drop-shadow(0 2px 0 #7a4a00)}',
      '.tpl{background:repeating-linear-gradient(0deg,#0000 0,#0000 22px,#7a4a2288 22px,#7a4a2288 24px),linear-gradient(#cf9553,#a46b35 60%,#8e5a2a);border:3px solid #5a3412;border-radius:16px;padding:6px 6px 3px;box-shadow:0 4px 0 #3d220b,inset 0 2px 0 #e9bb82}',
      '.tpl h1{margin:0;font:400 31px/.9 var(--hf);color:#fff;-webkit-text-stroke:6px #1b4a9c;paint-order:stroke fill}',
      '.tpl h1 span{display:block}.tpl h1 .y{font-size:40px;color:#ffd62e;-webkit-text-stroke:6px #8a4300}',
      '.trib{margin:-3px 4px 0;padding:4px 6px;border-radius:14px;background:linear-gradient(#b87b45,#7d4724);border:2px solid #4b2a0f;color:#fff6dc;font:800 11.5px/1.15 Nunito,sans-serif;text-shadow:0 1px 0 #3a1f08,0 0 3px #3a1f08;box-shadow:0 3px 0 #3d220b}',
      '.thouse{position:absolute;right:2%;top:calc(50px + var(--tk-top));font-size:56px;line-height:1;z-index:2;filter:drop-shadow(0 4px 2px #0a4a8a44)}',
      '.ttree{position:absolute;right:-6px;top:calc(16px + var(--tk-top));font-size:52px;line-height:1;z-index:1}',
      '.tkb{position:relative;z-index:4;padding:0 10px;flex:1;min-height:0;display:flex;flex-direction:column}',
      '.tkt{flex:none;display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:-4px}',
      '.tt{position:relative;border:2px solid #fff;border-radius:18px;padding:7px 1px 6px;background:linear-gradient(#f6fbff,#cde6fa);box-shadow:0 3px 0 #1a6fb8aa;display:flex;flex-direction:column;align-items:center;gap:2px;font:800 11.5px Nunito,sans-serif;color:#1a3f7a;cursor:pointer;min-width:0}',
      '.tt i{font-style:normal;font-size:28px;line-height:1.15}.tt span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.tt.on{background:linear-gradient(#63c0ff,#1d7fdc);color:#fff;border-color:#ffc21a;box-shadow:0 0 0 2px #ffe27a,0 3px 0 #0b4f94;text-shadow:0 1px 0 #0b3f7a}',
      '.tt.on::after{content:"";position:absolute;left:50%;bottom:-11px;transform:translateX(-50%);border:8px solid transparent;border-top-color:#ffc21a;border-bottom:0}',
      '.tt.add{background:linear-gradient(#e3ffc4,#93e25c);color:#1d5a0c;border-color:#fff}',
      '.tt.add i{width:31px;height:31px;margin:1px 0;border-radius:50%;background:linear-gradient(#66dc43,#1f9a14);color:#fff;font:400 25px/31px var(--hf);box-shadow:0 2px 0 #167a0c}',
      '.tkl{flex:1;min-height:0;margin-top:16px;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:2px 0 8px;scrollbar-width:none}.tkl::-webkit-scrollbar{display:none}',
      '.tfoot{position:relative;height:74px;margin-top:4px;overflow:hidden}',
      '.tfoot .lp{position:absolute;border-radius:50%;background:radial-gradient(#7fe05a,#3fa326);box-shadow:0 2px 0 #1f7a1a,inset 0 2px 0 #b6f58f}',
      '.tfoot .l1{left:30%;top:22px;width:62px;height:24px}.tfoot .l2{left:60%;top:40px;width:46px;height:18px}',
      '.tfoot .lt{position:absolute;left:3%;bottom:2px;font-size:44px;line-height:1;filter:drop-shadow(0 3px 0 #0a4a8a44)}',
      '.tfoot .fe{position:absolute;right:0;bottom:0;width:76px;height:44px;background:linear-gradient(90deg,#0000 0 6px,#b37a40 6px 16px,#0000 16px 30px,#b37a40 30px 40px,#0000 40px 54px,#b37a40 54px 64px,#0000 64px),linear-gradient(#0000 0 12px,#c98b4c 12px 20px,#0000 20px 28px,#c98b4c 28px 36px,#0000 36px);border-radius:6px;opacity:.95}',
      '.tr{display:flex;align-items:center;gap:10px;padding:10px 12px 10px 10px;margin-bottom:11px;border-radius:26px;background:linear-gradient(#fcfeff,#e2eefb);border:3px solid #c9e2f8;box-shadow:0 4px 0 #0d5fae88,inset 0 0 0 2px #fff;color:#14336e}',
      '.tic{width:58px;height:58px;flex:none;border-radius:50%;display:grid;place-items:center;background:radial-gradient(#f7fcff,#cfe6fa);box-shadow:inset 0 0 0 2px #fff}',
      '.tic img{width:46px;display:block}.tic svg{width:52px;height:52px;display:block}.tic.e{font-size:31px;line-height:1}',
      '.tic.lg2{overflow:hidden;background:#fff}.tic.lg2 img{width:100%;height:100%;object-fit:cover;border-radius:50%}',
      '.ttx{flex:1;min-width:0}.ttx b{display:block;font:800 17px/1.15 Nunito,sans-serif;color:#14336e;overflow-wrap:anywhere}',
      '.ttx small{display:block;margin-top:3px;font:800 13px Nunito,sans-serif;color:#5a7aa5}',
      '.rw{display:inline-flex;align-items:center;gap:4px;margin-top:5px;padding:2px 12px 2px 4px;border-radius:999px;background:#fff0ae;border:2px solid #fbe08a;color:#8a5208;font:800 15px/1.2 Nunito,sans-serif}.rw img{width:24px;height:24px}',
      '.tag{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;background:#d5e8b6;color:#2d6b14;font:800 11px Nunito,sans-serif;vertical-align:middle}',
      '.gb{flex:none;min-width:92px;height:52px;padding:0 12px;border-radius:20px;border:2px solid #d6ffbd;background:linear-gradient(#a2f26e,#38bb1e 55%,#27a312);box-shadow:0 4px 0 #1b7a0d,inset 0 2px 0 #ffffff77;color:#fff;font:400 25px var(--hf);text-shadow:0 2px 0 #1b6a0e;-webkit-text-stroke:.6px #1b6a0e;display:flex;align-items:center;justify-content:center;gap:1px;cursor:pointer}',
      '.gb:active{transform:translateY(3px);box-shadow:0 1px 0 #1b7a0d}.gb svg{width:20px;height:20px;flex:none}',
      '.gb.y{border-color:#fff0b0;background:linear-gradient(#ffe27a,#f5a817 60%,#ea930b);box-shadow:0 4px 0 #b06f00,inset 0 2px 0 #fff8;text-shadow:0 2px 0 #b06f00;-webkit-text-stroke:.6px #b06f00;font-size:21px}',
      '.gb.c{border-color:#fff;background:linear-gradient(#eef6ff,#bcd8f2);box-shadow:0 4px 0 #8fb2d4;color:#2a5a8a;font:800 15px Nunito,sans-serif;text-shadow:none;-webkit-text-stroke:0}',
      '.gb.dn{border-color:#f4f6f8;background:linear-gradient(#e9edf1,#c1c9d1);box-shadow:0 4px 0 #99a4af;color:#566472;font:800 16px Nunito,sans-serif;text-shadow:none;-webkit-text-stroke:0;gap:6px;cursor:default}',
      '.gb.dn:active{transform:none;box-shadow:0 4px 0 #99a4af}.gb.dn svg{width:26px;height:26px}',
      '.tlg{margin-bottom:11px;padding:10px 12px 12px;border-radius:26px;background:linear-gradient(#fcfeff,#e2eefb);border:3px solid #c9e2f8;box-shadow:0 4px 0 #0d5fae88,inset 0 0 0 2px #fff;color:#14336e}',
      '.tlg .tl1{display:flex;align-items:center;gap:10px}.tlg .tl1 .ttx b{font-size:19px}',
      '.tdays{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:10px}',
      '.td{text-align:center;border-radius:12px;background:#e6f1fc;border:2px solid #cfe5f9;color:#41618c;font:800 10px Nunito,sans-serif;padding:4px 0}.td b{display:block;margin-top:1px;font:800 14px Nunito,sans-serif}',
      '.td.on{background:#4cc22e;color:#fff;border-color:#2f9a1a}.td.l{background:#fff0ae;border-color:#f3c75a;color:#8a5208}',
      '.tmsg{margin-bottom:11px;padding:14px;border-radius:22px;text-align:center;color:#fff;font:800 15px Nunito,sans-serif;background:#ffffff33;border:2px solid #ffffff55;text-shadow:0 1px 2px #0b3f7a99}',
      '.tcard{margin-bottom:11px;padding:12px;border-radius:26px;background:linear-gradient(#fcfeff,#e2eefb);border:3px solid #c9e2f8;box-shadow:0 4px 0 #0d5fae88,inset 0 0 0 2px #fff;color:#14336e}',
      '.tkl>.note{color:#fff;text-shadow:0 1px 2px #0b3f7a99;text-align:center;margin:0 4px 11px}',
      '.tcard .bt.c{background:linear-gradient(#eef6ff,#bcd8f2);color:#2a5a8a;box-shadow:0 4px 0 #8fb2d4}',
      '.note{font-size:13px;color:var(--mute);margin:4px 2px 8px;font-weight:700}',
      '.tcard .note{color:#5a7aa5}.tcard .ofr{display:flex;align-items:center;gap:8px;justify-content:space-between;padding:8px 0;border-bottom:1px solid #cfe5f9}.tcard .ofr:last-of-type{border:0}',
      '.bt.w{min-width:84px}.tx{flex:1;min-width:0}.tx b{display:block}.tx small{display:block;color:var(--gold);font-size:14px}',
      '.lab{display:block;font-size:13px;color:var(--mute);margin:8px 0 3px}',
      '.pk{display:flex;align-items:center;gap:8px;width:100%;border:2px solid var(--cardb);background:#fff9;border-radius:14px;padding:9px 12px;margin-bottom:6px;font:800 15px Nunito,sans-serif;color:var(--ink);cursor:pointer;text-align:left}.pk.on{border-color:var(--g2);background:#d8efc0}',
      '.pk>span{flex:1;min-width:0;line-height:1.2}.pk small{display:block;font:800 11.5px Nunito,sans-serif;color:var(--mute)}.pk .pt{flex:none;padding:2px 8px;border-radius:999px;background:#ffe27a;color:#7a4a00;font:800 11px Nunito,sans-serif}.pk .pt.g{background:#bff09a;color:#1d5a0c}.pk>b{flex:none}.how{margin:10px 0 6px;padding:8px 10px;border-radius:12px;background:#fff8;border:2px dashed var(--cardb);font:800 12.5px/1.35 Nunito,sans-serif}.ab h4{margin:12px 0 3px;font:400 18px var(--hf);color:#2a6e12}.ab p{margin:0;font:800 13.5px/1.4 Nunito,sans-serif;color:var(--ink)}.ab .warn2{margin-top:12px;padding:8px 10px;border-radius:12px;background:#fff1c9;border:2px solid #f0c75a}',
      '.cp{display:flex;gap:8px;align-items:center;background:#fff8;border:2px solid var(--cardb);border-radius:14px;padding:6px 6px 6px 10px}.cp span{flex:1;word-break:break-all;font-size:14px}',
      '.prog{height:8px;border-radius:8px;background:#0001;margin-top:5px;overflow:hidden}.prog i{display:block;height:100%;background:var(--g2)}',
      '.farm{min-height:100%;background:linear-gradient(#a9f30a 0,#72da0c 30%,#58bf12);display:flex;flex-direction:column}',
      '.fh{position:relative;container-type:inline-size;flex:none}.fh .fbg{display:block;width:100%;aspect-ratio:1024/290}',
      '.fp{position:absolute;top:19%;height:28%;display:flex;align-items:center;gap:.8cqw;padding:0 1cqw;border-radius:5cqw;border:.6cqw solid #e6c986;background:linear-gradient(#fffbee,#f8e9c3);box-shadow:0 .7cqw 0 #00000026;box-sizing:border-box}',
      '.fp.g{left:45.1%;width:16.9%}.fp.p{left:62.2%;width:16.9%}.fp.f{left:79.2%;width:17.4%}',
      '.fp img{height:66%;width:auto;flex:none}.fp span{min-width:0;line-height:1;text-align:center;flex:1}',
      '.fp b{display:block;font:400 3.8cqw var(--hf);color:#5b3a10;white-space:nowrap}.fp small{display:block;font:800 2.4cqw Nunito,sans-serif;color:#8a6a2a;white-space:nowrap;overflow:hidden}',
      '.fgear,.ftg{position:absolute;top:1%;width:8cqw;height:8cqw;border-radius:50%;border:.6cqw solid #bfe6ff;background:linear-gradient(#49b0ff,#1565c0);padding:0;display:grid;place-items:center;font-size:4cqw;cursor:pointer;color:#fff}',
      '.fgear{right:1%}.ftg{right:11%}',
      '.farm .evb{position:absolute;right:1.5%;top:52%;z-index:5;display:flex;flex-direction:column;align-items:center;gap:0;width:13cqw;padding:.6cqw 0;border:.6cqw solid #fff;border-radius:3.5cqw;background:linear-gradient(#ffb33a,#e8601a);box-shadow:0 .8cqw 0 #9a3c08;color:#fff;cursor:pointer;font:400 3.2cqw var(--hf);text-shadow:0 1px 1px #0008}',
      '.farm .evb i{font-style:normal;font-size:5.2cqw;line-height:1.1}.farm .evb b{position:absolute;top:-1cqw;right:-1cqw;width:3cqw;height:3cqw;border-radius:50%;background:#ef3030;border:.4cqw solid #fff}',
      '.pgrid{flex:1;display:grid;grid-template-columns:1fr 1fr;align-content:space-evenly;gap:6px 4px;padding:6px 4px 10px}',
      '.pc{display:flex;flex-direction:column;align-items:center;min-width:0}',
      '.pa{position:relative;width:100%;aspect-ratio:504/268;border:0;background:none;padding:0;cursor:pointer;container-type:inline-size;overflow:hidden}.pa .pbg{display:block;width:100%}',
      '.pc.st-empty .pbg{filter:saturate(.35) brightness(.92)}',
      '.sw{position:absolute;width:19%;animation:pswim linear infinite;pointer-events:none}.sw img{display:block;width:100%;filter:drop-shadow(0 2px 2px #03496a66)}',
      '.sw.s0{top:27%}.sw.s1{top:43%}.sw.s2{top:56%}',
      '@keyframes pswim{0%{left:24%;transform:scaleX(1)}46%{left:58%;transform:scaleX(1)}50%{left:58%;transform:scaleX(-1)}96%{left:24%;transform:scaleX(-1)}100%{left:24%;transform:scaleX(1)}}',
      '.pn{position:absolute;left:50%;bottom:1%;transform:translateX(-50%);white-space:nowrap;background:#00000080;color:#fff;border-radius:99px;padding:1px 7px;font:800 11px Nunito,sans-serif}.pn b{color:#ffe27a}',
      '.pmood{position:absolute;right:4%;top:2%;font-size:15cqw;line-height:1}',
      '.pbt{margin-top:2px;min-width:72%;height:30px;border:2px solid #fff;border-radius:99px;font:400 15px var(--hf);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px;padding:0 10px;text-shadow:0 1px 1px #0006}',
      '.pbt img{height:17px}',
      '.pbt.go{background:linear-gradient(#ffd75a,#ea930b);box-shadow:0 3px 0 #a85c04;animation:ppulse 1.1s ease-in-out infinite alternate}',
      '.pbt.feed{background:linear-gradient(#8be04c,#2f9a17);box-shadow:0 3px 0 #1d6a0c}',
      '.pbt.wait{background:linear-gradient(#b7885a,#7a4a22);box-shadow:0 3px 0 #4b2a0f}',
      '.pbt.buy{background:linear-gradient(#49b0ff,#1b78d6);box-shadow:0 3px 0 #0b4a8a}',
      '@keyframes ppulse{to{transform:scale(1.07)}}',
      '.pfs1{display:flex;gap:10px;justify-content:center;margin:10px 0 4px}.pf1{position:relative;width:88px;height:76px;border-radius:18px;display:grid;place-items:center}.pf1 img{width:80%}.pf1 i{position:absolute;right:-4px;top:-6px;font-style:normal;font-size:24px}',
      '.pst{text-align:center;margin:4px 0 8px;font-size:17px}',
      '.need{display:flex;align-items:center;gap:12px;background:var(--card);border:2px solid var(--cardb);border-radius:18px;padding:8px 12px;margin-bottom:10px}.need small{display:block;color:var(--mute)}.need .cbag{width:48px;display:block}.need .cbag svg,.need .cbag img{max-width:100%}',
      '@media (prefers-reduced-motion:reduce){.sw,.pbt.go{animation:none}}',
      '@media (prefers-reduced-motion:reduce){.tfish{animation:none}}'
    ].join('\n');
    var el = document.createElement('style'); el.id = 'tk-css'; el.textContent = c; document.head.appendChild(el);
  })();
  var CFG0 = window.PM_CONFIG || {};
  var TG = window.Telegram && window.Telegram.WebApp;
  // Telegram draws its Close / menu buttons over the top of the game: keep the Tasks header below them
  function safeTop() {
    try {
      var a = (TG.safeAreaInset && TG.safeAreaInset.top) || 0, b = (TG.contentSafeAreaInset && TG.contentSafeAreaInset.top) || 0;
      var m = a + b || Number(CFG0.TASK_TOP) || 0; // Telegram's value, or the manual one from site-config.js
      if (m > 0) document.documentElement.style.setProperty('--tk-js', m + 'px');
      else if (TG.isFullscreen === false) document.documentElement.style.removeProperty('--tk-js');
    } catch (e) { /* old Telegram: the CSS variables are used instead */ }
  }
  if (TG && TG.onEvent) ['safeAreaChanged', 'contentSafeAreaChanged', 'fullscreenChanged', 'viewportChanged'].forEach(function (ev) { try { TG.onEvent(ev, safeTop); } catch (e) { /* ignore */ } });
  safeTop();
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
  var TABS = [['pond', '🌊', 'pond'], ['fish', '🐟', 'fish'], ['task', '📅', 'tasks'], ['friends', '🎁', 'friends'], ['profile', '👤', 'profile']];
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
  // short form for the small boxes at the top: 950, 1K, 1.1K, 28.5K, 1.2M (always rounded DOWN, never shows more than the player has)
  var short = function (n) {
    n = Math.floor(Number(n) || 0);
    var u = n >= 1e9 ? [1e9, 'B'] : n >= 1e6 ? [1e6, 'M'] : n >= 1e3 ? [1e3, 'K'] : null;
    return u ? Math.floor(n / (u[0] / 10)) / 10 + u[1] : String(n);
  };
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
  // ---------- the six ponds (one per fish type). The server decides everything; these only read its state ----------
  var pondOf = function (id) { return (st.ponds || {})[id] || null; };
  // the admin's fish limit: only this many fish swim and earn in the pond
  var limitOf = function (id) { var v = CFG.fishMax && CFG.fishMax[id]; return v === undefined || v === null ? 3 : v; };
  // a rented fish has an end time x; it swims on top of the limit
  var rented = function (id) { return st.fishes.filter(function (f) { return f.id === id && f.x > now(); }); };
  var inPond = function (id) { return Math.min(limitOf(id), owned(id)) + rented(id).length; };
  var fishIn = function () { return FISH.reduce(function (a, f) { return a + Math.min(limitOf(f.id), owned(f.id)); }, 0); };
  // 'empty' no fish | 'hungry' needs food | 'work' making $POND | 'ready' collect now
  var pondState = function (id) { var p = pondOf(id); if (p) return p.until <= now() ? 'ready' : 'work'; return inPond(id) ? 'hungry' : 'empty'; };
  var pondSig = function () { return FISH.map(function (f) { return f.id + inPond(f.id) + '/' + limitOf(f.id) + pondState(f.id); }).join(','); };
  var hms = function (ms) { var x = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(x / 3600), m = Math.floor(x % 3600 / 60); return (h ? h + ':' + ('0' + m).slice(-2) : m) + ':' + ('0' + (x % 60)).slice(-2); };
  var stock = function (id) { return st.feed[id] || 0; };
  var todayN = function (map, id) { return st.day === today() ? (map[id] || 0) : 0; };
  var mmss = function (ms) { var s2 = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s2 / 60); return m + ':' + ('0' + (s2 % 60)).slice(-2); };
  var owned = function (id) { return st.fishes.filter(function (f) { return f.id === id && !f.x; }).length; };
  var totalFeed = function () { return Object.keys(st.feed).reduce(function (a, k) { return a + (st.feed[k] || 0); }, 0); };

  var hd = function (ti, s) { return '<div class="hd"><i class="cl c1"></i><i class="cl c2"></i><h1>' + esc(ti) + '</h1><p>' + esc(s) + '</p></div>'; };
  var coin = function (n) { return '<span class="price"><i class="cn"></i>' + num(n) + '</span>'; };
  var tg = function (a, id, extra) { return 'data-a="' + a + '"' + (id !== undefined ? ' data-id="' + esc(id) + '"' : '') + (extra || ''); };

  var IC_SND = function () { return Snd.isOn() ? IC.on : IC.off; };

  function taskReady(id) {
    if (id === 'feed') return st.fed >= 3;
    if (id === 'three') return st.fishes.length >= 3;
    if (id === 'inv1') return (st.refToday || 0) >= 1; // friends invited TODAY (daily mission)
    if (id === 'inv3') return (st.refToday || 0) >= 3;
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

  // random id of this phone/browser, kept in its storage. The server only keeps a hash of it (max 2 accounts per device).
  function getDev() {
    function rnd() { var a = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(a); return Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }
    try {
      var v = localStorage.getItem('pm_dev');
      if (v && /^[a-f0-9]{32}$/.test(v)) return v;
      v = rnd(); localStorage.setItem('pm_dev', v); return v;
    } catch (e) { return rnd(); }
  }
  // Phone fingerprint: built from the phone's own hardware/screen/GPU, so it is the SAME for every Telegram account opened on this phone
  // (the random id above can differ between Telegram accounts). The server only keeps a hash of it.
  function getFp() {
    try {
      var gl = '', c = document.createElement('canvas'), g = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (g) { var e = g.getExtension('WEBGL_debug_renderer_info'); gl = e ? g.getParameter(e.UNMASKED_VENDOR_WEBGL) + '/' + g.getParameter(e.UNMASKED_RENDERER_WEBGL) : String(g.getParameter(g.RENDERER)); }
      var sw = Math.max(screen.width, screen.height), sh = Math.min(screen.width, screen.height);
      var raw = [sw, sh, screen.colorDepth, Math.round((window.devicePixelRatio || 1) * 100), navigator.hardwareConcurrency || 0, navigator.deviceMemory || 0, navigator.maxTouchPoints || 0, navigator.platform || '', (Intl.DateTimeFormat().resolvedOptions().timeZone) || '', gl].join('|');
      var h1 = 0xdeadbeef, h2 = 0x41c6ce57, h3 = 0x9e3779b9, h4 = 0x85ebca6b;
      for (var i = 0; i < raw.length; i++) {
        var ch = raw.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); h3 = Math.imul(h3 ^ ch, 2246822507); h4 = Math.imul(h4 ^ ch, 3266489909);
      }
      return [h1, h2, h3, h4].map(function (x) { return ('00000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
    } catch (e) { return ''; }
  }
  // Cloudflare Turnstile "Quick check" window (only new players see it; the server asks for it)
  var tsLoad = null;
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(true);
    if (tsLoad) return tsLoad;
    tsLoad = new Promise(function (resolve) {
      var sc = document.createElement('script');
      sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      sc.async = true;
      sc.onload = function () { resolve(!!window.turnstile); };
      sc.onerror = function () { tsLoad = null; resolve(false); };
      document.head.appendChild(sc);
    });
    return tsLoad;
  }
  function askVerify() {
    var key = CFG0W().TURNSTILE_SITE_KEY;
    return new Promise(function (resolve, reject) {
      if (!key) return reject(Object.assign(new Error('Check is not set up'), { code: 'verify_off' }));
      var d = document.createElement('div');
      d.className = 'modal';
      d.style.alignItems = 'center';
      d.innerHTML = '<div class="sheet" style="border-radius:26px;margin:0 16px;text-align:center"><div style="font:400 54px var(--hf)">🐠</div><h3>' + esc(t('vf_t')) + '</h3><p style="margin:6px 0 14px">' + esc(t('vf_m')) + '</p><div id="tsbox" style="display:flex;justify-content:center;min-height:70px"></div><p id="tserr" style="color:#c0392b;font-weight:800;min-height:20px;margin:8px 0 0"></p></div>';
      document.getElementById('app').appendChild(d);
      loadTurnstile().then(function (ok) {
        if (!ok) { d.remove(); return reject(Object.assign(new Error('Check could not load'), { code: 'verify_off' })); }
        var wid = window.turnstile.render(d.querySelector('#tsbox'), {
          sitekey: key,
          theme: 'light',
          callback: function (token) { d.remove(); resolve(token); },
          'error-callback': function () { var e = d.querySelector('#tserr'); if (e) e.textContent = t('vf_err'); try { window.turnstile.reset(wid); } catch (x) { /* ignore */ } },
          'expired-callback': function () { try { window.turnstile.reset(wid); } catch (x) { /* ignore */ } }
        });
      });
    });
  }
  // login; a NEW player is asked for the Cloudflare check first (existing players never see it)
  async function loginChecked() {
    var ts = '';
    for (var i = 0; i < 5; i++) {
      try { return await login(ts); } catch (e) {
        if (e.code !== 'verify') throw e;
        ts = await askVerify();
      }
    }
    throw Object.assign(new Error(t('vf_err')), { code: 'verify_fail' });
  }

  async function login(ts) {
    var r = await Api.post('/api/login', { dev: getDev(), fp: getFp(), ts: ts || '' }, { timeout: 45000, retries: 1 });
    CFG = r.config;
    ME = r.me;
    buildFish();
    setState(r);
    preloadTasks(); // get the task lists ready before the player opens the Tasks page
    loadEvent(); // for the red dot on the Event button
    sv = null; loadSev(); // Special Event (only when the admin switched it on)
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
      if (r.message && path !== 'buy' && path !== 'buyfeed' && path !== 'promo') G.toast(I18N.msg(r.message).replace(/^\+(\d[\d,]*) coins$/, function (m, n) { return t('rew', { n: n }); }).replace(/^\+(\d[\d,]*) POND$/, function (m, n) { return '+' + n + ' $POND'; }));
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
  var TRF_MSG = { none: 'part_none', limit: 'part_limit', unavailable: 'part_unavail', off: 'part_unavail', not_completed: 'part_notdone', not_rewarded: 'trf_noreward', expired: 'trf_expired' };
  function trfAnswer(r) {
    // "not finished yet" / "too fast": keep the list on the screen
    var keep = (r.status === 'not_completed' || r.status === 'too_fast') && G.trf ? G.trf.offers : null;
    G.trf = Object.assign({}, r, { offers: r.status === 'offers' ? r.offers : keep });
    if (TRF_MSG[r.status]) G.toast(t(TRF_MSG[r.status]));
    draw(true);
  }
  function tgrassAnswer(r) {
    G.tgr = r;
    if (r.status !== 'offers' && r.status !== 'not_completed') G.tgr = Object.assign({}, r, { offers: null });
    if (TGR_MSG[r.status]) G.toast(t(TGR_MSG[r.status]));
    draw(true);
  }

  // ---------- EVENT PASS (monthly). The texts are English for every language. ----------
  var ev = null, evErr = false, evLink = null;
  var evReady = function () {
    var x = ev && ev.status === 'ok' && ev.tasks[ev.i];
    return !!x && x.go !== 'link' && x.prog >= x.need;
  };
  function dotEvent() {
    var b = $('#view .evb'); if (!b) return;
    var d = b.querySelector('b');
    if (evReady() && !d) b.appendChild(document.createElement('b'));
    if (!evReady() && d) d.remove();
  }
  async function loadEvent() {
    try {
      var r = await Api.post('/api/event', {}, { timeout: 10000, retries: 1 });
      ev = r.event; evErr = false;
    } catch (e) { evErr = true; }
    if (G.tab === 'event') { draw(true); evScroll(); } else dotEvent();
  }
  function evScroll() {
    var row = $('#view .evr.cur'), v = $('#view');
    if (row && v && ev.i > 2) v.scrollTop = Math.max(0, row.offsetTop - v.clientHeight / 3);
  }
  var evIcon = function (r) {
    var src = r.t === 'gold' ? 'ui-i_gold.png' : r.t === 'pond' ? 'ui-i_pond.png' : r.t === 'feed' ? 'ui-i_feed.png' : (by(r.id) || by('clown')).h;
    return '<img alt="" src="' + src + '">';
  };
  function evRow(x, i) {
    var done = i < ev.i, cur = i === ev.i, ready = cur && x.go !== 'link' && x.prog >= x.need;
    var shot = x.k === 'proof', skipped = done && (ev.skips || []).indexOf(i) >= 0;
    if (shot && cur && x.proof === 'ok') ready = true;
    var left = '<div class="evc t"><b>' + x.e + ' ' + esc(x.title) + '</b>';
    if (cur && x.go !== 'link') left += '<div class="evp"><i style="width:' + Math.round(100 * x.prog / x.need) + '%"></i><span>' + x.prog + ' / ' + x.need + '</span></div>';
    if (cur && x.go !== 'link' && !ready) left += '<button class="bt sm" ' + tg('evgo') + '>Go</button>';
    if (cur && x.go === 'link' && !shot) left += '<button class="bt sm" ' + tg('evopenlink') + '>Open</button>';
    if (cur && shot) left += x.proof === 'wait' ? '<em>⏳ Checking your screenshot</em>' : x.proof === 'ok' ? '<em>✓ Approved</em>' : (x.proof === 'no' ? '<em>❌ Not accepted, send again</em>' : '') + '<button class="bt sm" ' + tg('evproof') + '>Do task 📸</button>';
    if (cur && !ready && ev.skipLeft > 0) left += '<button class="evsk" ' + tg('evskip') + '>⏭ Skip (' + ev.skipLeft + ' left)</button>';
    left += '</div>';
    var right = '<div class="evc r">' + evIcon(x.r) + '<b>' + esc(x.r.text) + '</b>';
    if (done) right += skipped ? '<em>⏭ Skipped</em>' : '<em>✓ Claimed</em>';
    else if (!cur) right += '<em>🔒</em>';
    else if (ready) right += '<button class="bt sm y" ' + tg('evclaim') + '>Claim</button>';
    else if (x.go === 'link' && evLink && evLink.i === i) {
      var until = evLink.at + evLink.wait * 1000;
      right += until > Date.now() ? '<button class="gb c wt" data-until="' + until + '" ' + tg('evclaim') + '>' + esc(t('tk_wait', { n: Math.ceil((until - Date.now()) / 1000) })) + '</button>' : '<button class="bt sm y" ' + tg('evclaim') + '>Claim</button>';
    }
    right += '</div>';
    return '<div class="evr' + (skipped ? ' skp' : '') + (done ? ' done' : cur ? ' cur' : ' lock') + '">' + left + '<div class="evm"><span>' + (done ? '✓' : i + 1) + '</span></div>' + right + '</div>';
  }
  // time left in this month's pass, redrawn every second
  function evLeft(end) {
    var s = Math.floor((end - now()) / 1000);
    if (s <= 0) return 'This event has ended';
    var d = Math.floor(s / 86400), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'Ends in ' + d + (d === 1 ? ' day ' : ' days ') + p(Math.floor(s / 3600) % 24) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60);
  }
  setInterval(function () {
    var el = document.querySelector('[data-evend]');
    if (el) el.textContent = evLeft(Number(el.getAttribute('data-evend')));
  }, 1000);
  function eventV() {
    var head = '<div class="evh"><button class="evx" ' + tg('go', 'pond') + '>‹</button><h1>EVENT PASS</h1>';
    var body;
    if (!ev) {
      head += '</div>';
      body = evErr ? '<div class="evn">No connection to server<br><button class="bt sm y" ' + tg('evopen') + '>↻</button></div>' : '<div class="evn">Loading…</div>';
    } else if (ev.status !== 'ok') {
      head += '<p>Starts on the 1st of every month</p></div>';
      body = '<div class="evn">🎁<br>Coming soon!<br><small>The new event starts on the 1st of the month.</small></div>';
    } else {
      var mn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      head += '<div class="evmon">📅 ' + mn[Number(ev.month.slice(5, 7)) - 1] + ' ' + ev.month.slice(0, 4) + '</div>' +
        '<div class="evend">⏳ <span data-evend="' + ev.ends + '">' + evLeft(ev.ends) + '</span></div>' +
        '<p>' + ev.i + ' / ' + ev.tasks.length + ' done</p><small>Finish a task to unlock the next one. Resets on the 1st.</small></div>';
      body = '<div class="evt"><span>TASK</span><span></span><span>REWARD</span></div>' + ev.tasks.map(evRow).join('') +
        (ev.i >= ev.tasks.length ? '<div class="evn">🎉 All tasks finished!</div>' : '');
    }
    return '<div class="evw">' + head + body + '</div>';
  }
  (function () {
    var c = document.createElement('style'); c.id = 'ev-css';
    c.textContent = '.sp .evb{position:absolute;right:6.4%;top:calc(7.6% + 14cqw);width:14cqw;height:14cqw;border-radius:4cqw;border:.8cqw solid #fff3c4;background:linear-gradient(#ffcf4a,#f08a0a);box-shadow:0 1cqw 0 #8a4a0088;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;cursor:pointer;z-index:6;color:#fff;font:400 3.4cqw var(--hf)}' +
      '.sp .evb i{font-style:normal;font-size:6.4cqw;line-height:1.1}.sp .evb b{position:absolute;right:-1cqw;top:-1cqw;width:3.4cqw;height:3.4cqw;border-radius:50%;background:#e8342a;border:.5cqw solid #fff}' +
      '.evw{min-height:100%;background:linear-gradient(#3aa8f0,#1668c4);padding:0 10px 24px}' +
      '.evmon{display:inline-block;margin:4px 0;padding:5px 18px;border-radius:999px;background:#ffd84a;border:2px solid #fff;color:#5b3a10;font:400 19px var(--hf)}.evend{margin:2px 0;font:900 17px Nunito,sans-serif;font-variant-numeric:tabular-nums}' +
      '.evh{position:relative;text-align:center;color:#fff;padding:12px 40px 10px}.evh h1{margin:0;font:400 30px var(--hf);color:#ffd84a;text-shadow:0 3px 0 #7a3f00}.evh p{margin:2px 0;font:800 15px Nunito,sans-serif}.evh small{font:800 12px Nunito,sans-serif;opacity:.85}' +
      '.evx{position:absolute;left:0;top:14px;width:36px;height:36px;border-radius:50%;border:2px solid #fff;background:#ffffff33;color:#fff;font:400 26px/1 var(--hf);cursor:pointer}' +
      '.evt,.evr{display:grid;grid-template-columns:1fr 40px 1fr;align-items:stretch}.evt span{text-align:center;font:400 15px var(--hf);color:#fff;letter-spacing:1px;padding-bottom:4px}' +
      '.evm{position:relative;display:grid;place-items:center}.evm:before{content:"";position:absolute;top:0;bottom:0;left:50%;width:6px;margin-left:-3px;background:#0d4a8f}' +
      '.evm span{position:relative;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#7d93ad;border:3px solid #fff;color:#fff;font:400 14px var(--hf)}' +
      '.evr.done .evm:before,.evr.done .evm span{background:#4fc12a}.evr.cur .evm span{background:#f0a30a;transform:scale(1.15)}' +
      '.evc{margin:5px 0;border-radius:16px;background:linear-gradient(#fffbee,#f8e9c3);border:3px solid #e6c986;padding:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;min-width:0;color:#5b3a10}' +
      '.evc b{font:800 13px/1.3 Nunito,sans-serif;overflow-wrap:anywhere}.evc img{width:40px;height:40px;object-fit:contain}.evc em{font:800 12px Nunito,sans-serif;font-style:normal;color:#2c7a12}' +
      '.evc .bt{width:100%;margin:0}.evc .gb{font-size:14px}.evr.lock .evc{opacity:.62}.evr.cur .evc{border-color:#f0a30a;box-shadow:0 0 0 3px #ffd84a}.evr.done .evc{background:#e4f7cf;border-color:#8fd06a}' +
      '.evp{position:relative;width:100%;height:18px;border-radius:9px;background:#0d4a8f;overflow:hidden}.evp i{position:absolute;left:0;top:0;bottom:0;background:#4fc12a}.evp span{position:relative;display:block;font:800 12px/18px Nunito,sans-serif;color:#fff}' +
      '.evn{margin:40px 10px;padding:26px 14px;border-radius:22px;background:#ffffff26;color:#fff;text-align:center;font:400 24px var(--hf)}.evn small{font:800 14px Nunito,sans-serif}' +
      '.sevfab{position:sticky;bottom:0;height:60px;flex:none;z-index:8;pointer-events:none}.sevfab button{pointer-events:auto;position:absolute;right:8px;bottom:5px;width:56px;height:56px;border-radius:50%;border:3px solid #fff3c4;color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;box-shadow:0 4px 10px #0006;animation:sevp 1.8s ease-in-out infinite}' +
      '.sevfab i{font-style:normal;font-size:24px;line-height:1.1}.sevfab span{font:800 9px Nunito,sans-serif;max-width:50px;overflow:hidden;white-space:nowrap;text-shadow:0 1px 2px #000a}.sevfab b{position:absolute;top:0;right:0;width:13px;height:13px;border-radius:50%;background:#ef3030;border:2px solid #fff}' +
      '@keyframes sevp{50%{transform:scale(1.08)}}' +
      '.sevw{min-height:100%;padding:0 12px 24px;color:#fff}.sevbig{font-size:54px;line-height:1.15}.sevx{display:inline-block;margin-top:6px;padding:5px 12px;border-radius:999px;background:#ffd84a;color:#5b3a10;font:800 13px Nunito,sans-serif}' +
      '.sevc{display:flex;gap:8px;align-items:center;margin:8px 0;padding:10px;border-radius:18px;background:linear-gradient(#fffbee,#f8e9c3);border:3px solid #e6c986;color:#5b3a10}.sevc.ready{border-color:#f0a30a;box-shadow:0 0 0 3px #ffd84a}.sevc.done{background:#e4f7cf;border-color:#8fcf6a}' +
      '.sevm{flex:1;min-width:0}.sevm h4{margin:0 0 6px;font:800 13.5px/1.35 Nunito,sans-serif;overflow-wrap:anywhere}.sevm .evp{margin-bottom:6px}.sevb{flex:none;text-align:center;min-width:78px}.sevb .gb{font-size:13px}.sevc em,.sevg em{font:800 12px Nunito,sans-serif;font-style:normal;color:#2c7a12}' +
      '.sevr{display:inline-flex;align-items:center;gap:6px;font:800 13px Nunito,sans-serif}.sevr img{width:28px;height:28px;object-fit:contain}' +
      '.sevg{margin:14px 0 8px;padding:14px;border-radius:22px;background:linear-gradient(#fff3c4,#ffd45a);border:3px solid #fff;text-align:center;color:#5b3a10}.sevgi{font-size:40px}.sevg h4{margin:0;font:400 22px var(--hf)}.sevg p{margin:4px 0 8px;font:800 12px Nunito,sans-serif}.sevg .bt{display:block;width:100%;margin-top:10px}.sevg em{display:block;margin-top:8px}' +
      '.gdfab{position:sticky;bottom:0;height:58px;z-index:8;pointer-events:none}.gdfab button{pointer-events:auto;position:absolute;right:10px;bottom:6px;width:48px;height:48px;border-radius:50%;border:3px solid #fff;background:linear-gradient(#49b0ff,#1565c0);box-shadow:0 4px 10px #0005;font-size:23px;line-height:1;padding:0;cursor:pointer}' +
      '.farm .gmb{position:absolute;left:1.5%;top:52%;z-index:5;display:flex;flex-direction:column;align-items:center;width:13cqw;padding:.6cqw 0;border:.6cqw solid #fff;border-radius:3.5cqw;background:linear-gradient(#49d0ff,#1565c0);box-shadow:0 1cqw 0 #0b3f7a88;color:#fff;cursor:pointer;animation:sevp 1.6s infinite}' +
      '.gmb i{font-style:normal;font-size:5.2cqw;line-height:1.1}.gmb span{font:800 2.4cqw Nunito,sans-serif;white-space:nowrap;max-width:100%;overflow:hidden;text-shadow:0 1px 2px #000a}.gmb b{position:absolute;top:-1cqw;right:-1cqw;width:3cqw;height:3cqw;border-radius:50%;background:#ef3030;border:.4cqw solid #fff}' +
      '.gmo{position:absolute;inset:0;z-index:60;background:linear-gradient(#3fb0ff,#0b4f8f);display:flex;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;touch-action:none}' +
      '.gmc{position:relative;width:calc(100% - 32px);max-width:360px;box-sizing:border-box;padding:18px 16px 20px;text-align:center;border-radius:24px;background:linear-gradient(#fff9e8,#fbefd0);border:4px solid #e6c986;color:#3a2a14;font:800 14px/1.5 Nunito,sans-serif}.gmc h2{margin:0;font:400 24px var(--hf)}.gmc .bt{width:100%;margin-top:6px}' +
      '.gmbig{font-size:52px;line-height:1.2}.gmz{color:#1565c0;font-size:18px}.gmn{margin:8px 0;padding:10px;border-radius:14px;background:#fff;border:2px solid #f0a30a;font-size:16px}' +
      '.gmx{width:36px;height:36px;border-radius:50%;border:3px solid #fff;background:#e8502a;color:#fff;font-size:16px;padding:0;cursor:pointer}.gmc .gmx{position:absolute;right:8px;top:8px}' +
      '.gmsea{position:absolute;inset:0;display:flex;flex-direction:column}.gmh{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;color:#fff;font:400 22px var(--hf);background:#0003}' +
      '.gmw{position:relative;flex:1;overflow:hidden;background:radial-gradient(circle at 20% 80%,#ffffff22 0 10px,#0000 11px),radial-gradient(circle at 75% 30%,#ffffff22 0 7px,#0000 8px)}' +
      '.gmf{position:absolute;left:0;top:0;width:84px;height:72px;padding:4px;border:0;background:none;cursor:pointer}.gmf img{width:100%;height:100%;object-fit:contain;pointer-events:none}.gmf.got{opacity:0;transition:opacity .25s}' +
      '#app{padding-top:var(--tk-js,calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px)));background:#2f9fe8}#view{background:var(--cream)}.tkp{--tk-top:0px!important}.gmh{padding-top:calc(12px + var(--tk-js,calc(var(--tg-safe-area-inset-top,0px) + var(--tg-content-safe-area-inset-top,0px))))!important}' +
      '.farm .spb{position:absolute;left:16%;top:52%;z-index:5;display:flex;flex-direction:column;align-items:center;width:15cqw;padding:.6cqw 0;border:.6cqw solid #fff;border-radius:3.5cqw;background:linear-gradient(#ffe23f,#f08a0a);box-shadow:0 1cqw 0 #8a4a0088;color:#fff;cursor:pointer}' +
      '.spb i{font-style:normal;font-size:5.2cqw;line-height:1.1}.spb span{font:800 2.4cqw Nunito,sans-serif;white-space:nowrap;max-width:100%;overflow:hidden;text-shadow:0 1px 2px #000a}' +
      '.tt u{text-decoration:none;font:800 9px/1.2 Nunito,sans-serif;background:#0d4a8f;color:#fff;border-radius:8px;padding:1px 5px;white-space:nowrap}' +
      '.tt em{position:absolute;top:-8px;right:-3px;font-style:normal;font-size:15px}' +
      '.tt.hot{background:linear-gradient(#fff6b0,#ffb81f);border-color:#fff;color:#6a3500;box-shadow:0 0 0 2px #ff7a00,0 0 10px #ffb300;animation:sevp 1.6s infinite}.tt.hot u{background:#d93a12}.tt.hot.on{background:linear-gradient(#ffb02e,#f0660a);color:#fff}' +
      '.mcc{display:flex;gap:8px;align-items:center;margin:8px 0;padding:12px;border-radius:18px;background:linear-gradient(#fff8d6,#ffe08a);border:3px solid #f0a30a;box-shadow:0 3px 0 #b66d0088;color:#5b3a10}.mct{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;align-items:flex-start}.mct b{font:900 14px/1.3 Nunito,sans-serif;overflow-wrap:anywhere}.mct .bad{color:#c62a12;font:800 11.5px Nunito,sans-serif}' +
      '.mcr{display:inline-flex;align-items:center;gap:5px;font:900 17px Nunito,sans-serif;color:#1f7a10}.mcr img{width:24px;height:24px;object-fit:contain}.mcw{font:800 12px Nunito,sans-serif;text-align:center;max-width:90px}' +
      '.mch{white-space:pre-line;margin:10px 0;padding:10px;border-radius:14px;background:#fff;border:2px solid #e2c88e;text-align:left;font:700 14px/1.5 Nunito,sans-serif;color:#3a2a14}.mcf{display:block;width:100%;margin:8px 0;text-align:center;cursor:pointer}.mcf input{position:absolute;width:1px;height:1px;opacity:0}#mcprev{display:block;max-width:100%;max-height:180px;margin:0 auto 8px;border-radius:10px;border:2px solid #e2c88e}#mcprev[hidden]{display:none}#mcsend:disabled{opacity:.5}' +
      '.evsk{margin-top:2px;border:0;background:none;color:#7a5a20;font:800 12px Nunito,sans-serif;text-decoration:underline;cursor:pointer;padding:4px}.evr.skp .evc{filter:grayscale(.8);opacity:.7}' +
      '.tour{position:absolute;inset:0;z-index:70}.tour:not(:has(.trg)){background:#000a}.trg{position:absolute;border:4px solid #ffe23f;border-radius:16px;box-shadow:0 0 0 2000px #000a,0 0 18px #ffe23f;pointer-events:none}' +
      '.trc{position:absolute;left:14px;right:14px;padding:14px 16px;border-radius:22px;background:linear-gradient(#fff9e8,#fbefd0);border:4px solid #e6c986;color:#3a2a14;text-align:center;z-index:2}.trc.mid{top:32%}.trc.up{top:14%}.trc.down{bottom:96px}.trc b{font:400 22px var(--hf)}.trc p{margin:6px 0;font:800 14px/1.5 Nunito,sans-serif}.trc small{font:800 11px Nunito,sans-serif;opacity:.6}.trc div{display:flex;gap:10px;margin-top:8px}.trc div .bt{flex:1;margin:0}' +
      '.sevn{margin-top:10px;padding:8px 10px;border-radius:12px;background:#0003;text-align:center;font:800 11.5px Nunito,sans-serif}';
    document.head.appendChild(c);
  })();

  // ---------- Special Event (the admin switches it on for some days) ----------
  var sv = null, svErr = false, svLink = null;
  var sevOn = function () { return !!(CFG && CFG.sev && CFG.sev.end > now()); };
  var sevReady = function () {
    return !!sv && sv.status === 'ok' && (sv.tasks.some(function (x) { return !x.claimed && x.go !== 'link' && x.prog >= x.need; }) || !!(sv.grand && sv.grand.ready));
  };
  async function loadSev() {
    if (!sevOn()) return;
    try {
      var r = await Api.post('/api/sev', {}, { timeout: 10000, retries: 1 });
      sv = r.sev; svErr = false;
      if (sv.status !== 'ok') CFG.sev = null; // switched off meanwhile
    } catch (e) { svErr = true; }
    if (G.tab === 'sev') sevDraw(); else if (G.tab === 'pond') draw(true);
  }
  function sevDraw() { var v = $('#view'), top = v.scrollTop; draw(true); v.scrollTop = top; }
  var sevLeft = function (end) {
    var ms = Math.max(0, end - now()), d = Math.floor(ms / 86400000), h = Math.floor(ms % 86400000 / 3600000);
    return d ? t('sev_dh', { d: d, h: h }) : hms(ms);
  };
  var sevGrad = function (c) { return 'linear-gradient(160deg,' + c[0] + ',' + c[1] + ')'; };
  function sevFab() {
    if (!sevOn()) return '';
    var e = CFG.sev;
    return '<div class="sevfab"><button ' + tg('sevopen') + ' style="background:' + esc(sevGrad(e.colors)) + '" aria-label="' + esc(e.name) + '"><i>' + esc(e.emoji) + '</i><span>' + esc(t('sev_btn')) + '</span>' + (sevReady() ? '<b></b>' : '') + '</button></div>';
  }
  var sevReward = function (r) {
    var x = r.t === 'gold' ? r.a + ' ' + t('gold') : r.t === 'pond' ? r.a + ' $POND' : null;
    if (!x && r.t === 'feed') x = r.a + '× ' + (r.text.replace(/^\d+×\s*/, ''));
    if (!x) { var f = by(r.id); x = (f ? fname(f) : r.text) + (r.t === 'rent' ? ' · ' + t('sev_days', { n: r.a }) : ''); }
    return '<span class="sevr">' + evIcon(r) + '<b>' + esc(x) + '</b></span>';
  };
  function sevTitle(x) {
    if (x.k === 'link') return x.title;
    return t('sm_' + x.k, { n: x.need, ch: x.ch || '' });
  }
  function sevCard(x) {
    var link = x.go === 'link', ready = !x.claimed && !link && x.prog >= x.need, btn = '';
    if (x.claimed) btn = '<em>✓ ' + esc(t('sev_done')) + '</em>';
    else if (ready) btn = '<button class="bt sm y" ' + tg('sevclaim', x.i) + '>' + esc(t('claim')) + '</button>';
    else if (link && svLink && svLink.i === x.i) {
      var until = svLink.at + svLink.wait * 1000;
      btn = until > Date.now() ? '<button class="gb c wt" data-until="' + until + '" ' + tg('sevclaim', x.i) + '>' + esc(t('tk_wait', { n: Math.ceil((until - Date.now()) / 1000) })) + '</button>' : '<button class="bt sm y" ' + tg('sevclaim', x.i) + '>' + esc(t('claim')) + '</button>';
    } else if (link) btn = '<button class="bt sm" ' + tg('sevlink', x.i) + '>' + esc(t('sev_open')) + '</button>';
    else btn = '<button class="bt sm" ' + tg('sevgo', x.i) + '>' + esc(t('sev_go')) + '</button>';
    var bar = !link ? '<div class="evp"><i style="width:' + Math.round(100 * x.prog / x.need) + '%"></i><span>' + x.prog + ' / ' + x.need + '</span></div>' : '';
    return '<div class="sevc' + (x.claimed ? ' done' : ready ? ' ready' : '') + '"><div class="sevm"><h4>' + x.e + ' ' + esc(sevTitle(x)) + '</h4>' + bar + sevReward(x.r) + '</div><div class="sevb">' + btn + '</div></div>';
  }
  function sevV() {
    var e = sv && sv.status === 'ok' ? sv : CFG.sev;
    var back = '<button class="evx" ' + tg('go', 'pond') + '>‹</button>';
    if (!e || (sv && sv.status !== 'ok') || e.end <= now()) return '<div class="sevw" style="background:' + sevGrad(['#3aa8f0', '#1668c4']) + '"><div class="evh">' + back + '</div><div class="evn">' + esc(t('sev_over')) + '</div></div>';
    var h = '<div class="sevw" style="background:' + esc(sevGrad(e.colors)) + '"><div class="evh">' + back + '<div class="sevbig">' + esc(e.emoji) + '</div><h1>' + esc(e.name) + '</h1>' +
      '<p>⏳ ' + esc(t('sev_left')) + ' <span data-sev="' + e.end + '">' + sevLeft(e.end) + '</span></p>' + (e.bonus > 0 ? '<div class="sevx">🌊 ' + esc(t('sev_bonus', { n: e.bonus })) + '</div>' : '') + '</div>';
    if (!sv) return h + (svErr ? '<div class="evn"><button class="bt sm y" ' + tg('sevopen') + '>↻</button></div>' : '<div class="evn">…</div>') + '</div>';
    h += sv.tasks.map(sevCard).join('');
    var g = sv.grand;
    if (g) h += '<div class="sevg"><div class="sevgi">🏆</div><h4>' + esc(t('sev_grand')) + '</h4><p>' + esc(t('sev_grand_sub')) + ' (' + sv.done + '/' + sv.tasks.length + ')</p>' + sevReward(g.r) +
      (g.claimed ? '<em>✓ ' + esc(t('sev_done')) + '</em>' : '<button class="bt y" ' + tg('sevclaim', -1) + (g.ready ? '' : ' disabled') + '>' + esc(t('claim')) + '</button>') + '</div>';
    return h + '<div class="sevn">' + esc(t('sev_note')) + '</div></div>';
  }

  // "Go" button of an event mission: open the page where it is done
  function goMission(go) {
    if (go === 'refer') G.tab = 'friends';
    else if (go === 'game') { G.tab = 'pond'; drawBar(); draw(true); $('#view').scrollTop = 0; return G.gmopen(); }
    else if (go === 'micro') return G.sponsorgo();
    else if (go === 'pond') G.tab = 'pond';
    else if (go === 'fish' || go === 'feed') { G.tab = 'fish'; G.shop = go; }
    else { G.tab = 'task'; G.tcat = go === 'ads' || go === 'posts' ? 'daily' : 'partner'; G.tsub = ''; loadTasks(G.tcat); }
    drawBar(); draw(true); $('#view').scrollTop = 0;
  }

  // a yes / no window that works in every Telegram version
  function askYes(text) {
    return new Promise(function (res) {
      try { if (TG && TG.showConfirm && TG.isVersionAtLeast && TG.isVersionAtLeast('6.2')) return TG.showConfirm(text, function (ok) { res(!!ok); }); } catch (e) { /* use the browser */ }
      res(window.confirm(text));
    });
  }

  // ---------- button actions (called from data-a="...") ----------
  // The automatic pop-up ads are in startAds() near the end of this file.


  // Short ads: Adsgram init (interstitial) should be shown a little MORE than Giga Pub.
  // GIGA_SHARE = how many Giga ads are allowed for every 1 Adsgram init ad (0.8 = 8 Giga for 10 Adsgram). Smaller number = less Giga.
  var GIGA_SHARE = 0.8, adMem = null;
  function adCount() {
    var d = new Date(now()).toISOString().slice(0, 10);
    if (!adMem) { try { adMem = JSON.parse(localStorage.getItem('pm_adn')); } catch (e) { /* no storage: keep in memory */ } }
    if (!adMem || adMem.d !== d) adMem = { d: d, i: 0, g: 0 };
    return adMem;
  }
  async function oneAd(net) {
    var ok = net === 'int' ? await Ads.interstitial() : await Ads.watch(net);
    if (ok && (net === 'int' || net === 'giga')) {
      var c = adCount();
      c[net === 'int' ? 'i' : 'g']++;
      try { localStorage.setItem('pm_adn', JSON.stringify(c)); } catch (e) { /* ignore */ }
    }
    return ok;
  }

  // one short ad: Adsgram init first, then Adexium. Giga Pub only when BOTH have no ad.
  // Once the Adsgram ad has been on screen, no other network plays after it.
  async function cheapAd() {
    var order = ['int', 'adexium', 'giga'], ok = false;
    for (var i = 0; i < order.length && !ok; i++) {
      var t1 = Date.now();
      ok = await oneAd(order[i]);
      // it was shown and skipped: do not show another one
      if (!ok && ((order[i] === 'int' && Ads.intStart) || (order[i] === 'adexium' ? Ads.reason === 'closed' : Date.now() - t1 > 2500))) break;
    }
    return ok;
  }

  // ---------- Claiming with the Adsgram init ad (same system as Gram Edge Farm, farms 1-3) ----------
  // Adsgram init plays first. The reward is given only when the ad finished AND it stayed at least 10 seconds.
  // Another network is used only when Adsgram has no ad at all, so nobody gets stuck.
  // Returns 'ok', 'short' (closed before 10 s) or 'fail' (no ad / skipped).
  var CLAIM_MIN_MS = 5000;   // the ad must be on screen at least this long (many Adsgram ads end before 10 s)
  // every claim ad must really be on screen (Ads.seen), whichever network showed it
  async function claimAd() {
    var t1 = Date.now(), ok = await oneAd('int');
    if (!ok) {
      if (Ads.intStart) return 'short'; // it really was on screen and was crossed: counts, and no other ad follows
      ok = await oneAd('adexium');
      if (!ok && Ads.reason !== 'closed') ok = await oneAd('giga');
      if (!ok) return 'fail';
    }
    return Ads.seen >= CLAIM_MIN_MS ? 'ok' : 'short';
  }

  // ---------- Fish catch game: 1 ad = 1 play. The server decides the reward. ----------
  var gm = null; // the open game window
  var gmLeft = function () {
    var g = CFG.game, u = st.gm && st.gm.d === new Date(now()).toISOString().slice(0, 10) ? st.gm.n : 0;
    return Math.max(0, g.daily - u);
  };
  function gmFab() {
    if (!CFG.game || !CFG.game.on) return '';
    return '<button class="gmb" ' + tg('gmopen') + ' aria-label="' + esc(t('gm_title')) + '"><i>🎣</i><span>' + esc(t('gm_btn')) + '</span>' + (gmLeft() ? '<b></b>' : '') + '</button>';
  }
  function gmClose() {
    if (!gm) return;
    cancelAnimationFrame(gm.raf);
    gm.el.remove(); gm = null;
  }
  function gmHome(note) {
    var g = CFG.game, left = gmLeft();
    gm.el.innerHTML = '<div class="gmc"><button class="gmx" ' + tg('gmclose') + '>✕</button><div class="gmbig">🎣</div><h2>' + esc(t('gm_title')) + '</h2>' +
      (note ? '<div class="gmn">' + note + '</div>' : '') +
      '<p>' + esc(t('gm_rule', { n: g.need, s: g.secs })) + '</p><p class="gmz">🌊 ' + g.min + ' – ' + g.max + ' $POND</p><p>' + esc(t('gm_left', { a: left, b: g.daily })) + '</p>' +
      (left ? '<button class="bt y" ' + tg('gmplay') + '>' + (CFG.adsOn ? '📺 ' : '▶ ') + esc(t(CFG.adsOn ? 'gm_start' : 'gm_go')) + '</button>' : '<p class="gmz">' + esc(t('gm_limit')) + '</p>') + '</div>';
  }
  function gmRun() {
    var g = CFG.game;
    gm.el.innerHTML = '<div class="gmsea"><div class="gmh"><span>🐟 <b id="gmsc">0</b> / ' + g.need + '</span><span>⏱ <b id="gmt">' + g.secs + '</b></span><button class="gmx" ' + tg('gmclose') + '>✕</button></div><div class="gmw"></div></div>';
    var sea = gm.el.querySelector('.gmw'), fish = [], score = 0, end = Date.now() + g.secs * 1000, last = 0, me = gm;
    function place(o, first) {
      o.dir = Math.random() < 0.5 ? 1 : -1;
      o.v = 70 + Math.random() * 110;
      o.y = Math.random() * Math.max(40, sea.clientHeight - 90);
      o.x = first ? Math.random() * (sea.clientWidth - 80) : o.dir > 0 ? -90 : sea.clientWidth + 10;
      o.img.src = FISH[Math.floor(Math.random() * FISH.length)].h;
    }
    function move(o) { o.el.style.transform = 'translate(' + o.x + 'px,' + (o.y + Math.sin(o.x / 40) * 8) + 'px)'; o.img.style.transform = 'scaleX(' + (o.dir > 0 ? -1 : 1) + ')'; }
    for (var i = 0; i < 6; i++) (function () {
      var el = document.createElement('button'), img = document.createElement('img'), o = { el: el, img: img, off: 0 };
      el.className = 'gmf'; img.alt = ''; el.appendChild(img); sea.appendChild(el);
      el.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        if (o.off || gm !== me) return;
        score++; o.off = Date.now() + 350; el.classList.add('got');
        Snd.play('coin');
        $('#gmsc').textContent = score;
      });
      place(o, true); move(o); fish.push(o);
    })();
    function step(ts) {
      if (gm !== me) return;
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
      fish.forEach(function (o) {
        if (o.off) { if (Date.now() < o.off) return; o.off = 0; o.el.classList.remove('got'); place(o); }
        o.x += o.dir * o.v * dt;
        if (o.x < -100 || o.x > sea.clientWidth + 20) place(o);
        move(o);
      });
      var left = Math.ceil((end - Date.now()) / 1000);
      $('#gmt').textContent = Math.max(0, left);
      if (left <= 0) return gmEnd(score);
      me.raf = requestAnimationFrame(step);
    }
    me.raf = requestAnimationFrame(step);
  }
  async function gmEnd(score) {
    var me = gm;
    gm.el.innerHTML = '<div class="gmc"><div class="gmbig">⏳</div></div>';
    var note;
    try {
      var r = await Api.post('/api/gamefinish', { score: score });
      setState(r); refreshHud();
      var won = /^\+(\d+) POND$/.exec(r.message || '');
      note = won ? '🎉 ' + esc(t('gm_win', { n: won[1] })) : esc(t('gm_miss', { n: score }));
      if (won) Snd.play('coin');
    } catch (e) { note = esc(I18N.msg(e.message) || 'Something went wrong'); }
    if (gm === me) gmHome(note);
  }
  async function gmPlay() {
    if (!gm || gm.busy || G.adBusy || G.busy) return;
    var me = gm;
    me.busy = true; G.adBusy = true;
    try {
      await Api.post('/api/gamestart', {});
      if (CFG.adsOn) {
        var t0 = Date.now();
        if (!(await cheapAd())) throw new Error(t('adfail'));
        var left = 4600 - (Date.now() - t0); // the server accepts no ad shorter than 4 seconds
        if (left > 0) await new Promise(function (r) { setTimeout(r, left); });
      }
      if (gm === me) gmRun();
    } catch (e) {
      G.toast(I18N.msg(e.message) || 'Something went wrong');
    }
    me.busy = false; G.adBusy = false;
  }

  var G = {
    tab: 'pond', shop: 'fish', sel: '', q: {}, t2: 0, busy: false, adBusy: false, depOpen: false, sig: '',
    tcat: 'daily', tsub: '', tl: {}, tpend: {}, tgr: null, mine: null, order: null, cf: { vt: 'link', pkg: 100, title: '', url: '', channel: '', bot: '' },
    go: function (b) {
      G.tab = b.dataset.id; G.tsub = ''; drawBar(); draw(true);
      if (G.tab === 'task') loadTasks(G.tcat);
    },
    // ----- special event -----
    sevopen: function () { G.tab = 'sev'; svErr = false; drawBar(); draw(true); $('#view').scrollTop = 0; loadSev(); },
    sevgo: function (b) {
      var x = sv && sv.tasks[Number(b.dataset.id)]; if (!x) return;
      goMission(x.go);
    },
    sevlink: async function (b) {
      var i = Number(b.dataset.id), x = sv && sv.tasks[i]; if (!x || !x.link) return;
      var r = await call('sevstart', { i: i });
      if (!r) return;
      if (r.join) { openLink(r.join); return G.toast(t('pt_join')); }
      svLink = { i: i, t: r.t, sig: r.sig, wait: r.wait, at: Date.now() };
      openLink(x.link);
      sevDraw();
    },
    sevclaim: async function (b) {
      if (!sv) return;
      var i = Number(b.dataset.id), body = { i: i };
      if (svLink && svLink.i === i) {
        if (svLink.at + svLink.wait * 1000 > Date.now()) return;
        body.t = svLink.t; body.sig = svLink.sig;
      }
      var r = await call('sevclaim', body);
      if (!r) return loadSev();
      setState(r); sv = r.sev; if (svLink && svLink.i === i) svLink = null;
      Snd.play('coin'); G.toast(r.message);
      sevDraw();
    },
    // ----- event pass -----
    evopen: function () { G.tab = 'event'; evErr = false; drawBar(); draw(true); evScroll(); loadEvent(); },
    evgo: function () {
      var x = ev && ev.tasks[ev.i]; if (!x) return;
      goMission(x.go);
    },
    evopenlink: async function () {
      var x = ev && ev.tasks[ev.i]; if (!x || !x.link) return;
      var i = ev.i;
      var r = await call('evstart', { i: i });
      if (!r) return;
      if (r.join) { openLink(r.join); return G.toast(t('pt_join')); }
      evLink = { i: i, t: r.t, sig: r.sig, wait: r.wait, at: Date.now() };
      openLink(x.link);
      var top = $('#view').scrollTop; draw(true); $('#view').scrollTop = top;
    },
    evclaim: async function () {
      if (!ev) return;
      var body = { i: ev.i };
      if (evLink && evLink.i === ev.i) {
        if (evLink.at + evLink.wait * 1000 > Date.now()) return;
        body.t = evLink.t; body.sig = evLink.sig;
      }
      var r = await call('evclaim', body);
      if (!r) return loadEvent();
      setState(r); ev = r.event; evLink = null;
      Snd.play('coin'); G.toast(r.message);
      draw(true); evScroll();
    },
    // ----- micro tasks / screenshot -----
    mcopen: function (b) {
      var x = (G.mc || []).filter(function (m) { return m.id === b.dataset.id; })[0];
      if (x) proofSheet({ id: x.id, title: x.title, how: x.how, url: x.url, reward: mcReward(x.r) });
    },
    mclink: function () { if (pf) openLink(pf.o.url); },
    mcsend: async function () {
      if (!pf || !pf.img || G.busy) return;
      var me = pf, body = me.o.ev !== undefined ? { ev: me.o.ev, img: me.img } : { id: me.o.id, img: me.img };
      $('#mcsend').disabled = true;
      var r = await call('proof', body);
      if (!r) { if ($('#mcsend')) $('#mcsend').disabled = false; return; }
      G.mc = r.micro || G.mc;
      if (r.event) ev = r.event;
      pf = null; G.shut(); G.toast(t('mc_sent')); draw(true);
    },
    evproof: function () {
      var x = ev && ev.tasks[ev.i];
      if (x) proofSheet({ ev: ev.i, title: x.title, how: x.how, url: x.link, reward: '<span class="mcr">' + evIcon(x.r) + esc(x.r.text) + '</span>' });
    },
    evskip: async function () {
      if (!ev || !ev.skipLeft || G.busy) return;
      if (!(await askYes('Skip this task? You get no reward for it. Skips left this month: ' + ev.skipLeft))) return;
      var r = await call('evskip', { i: ev.i });
      if (!r) return loadEvent();
      setState(r); ev = r.event; evLink = null; G.toast('⏭ ' + r.message); draw(true); evScroll();
    },
    sponsorgo: function () { G.tab = 'task'; G.tcat = 'earn'; G.tsub = ''; drawBar(); draw(true); $('#view').scrollTop = 0; loadTasks('earn'); loadMicro(); },
    trnext: function () { if (!tour) return; tour.i += 1; if (tour.i >= TOUR.length) tourEnd(); else tourShow(); },
    trskip: function () { tourEnd(); },
    // ----- tasks page -----
    tcatset: function (b) { G.tcat = b.dataset.id; G.tsub = ''; draw(true); var c = G.tl[G.tcat]; if (!c || !c.items || Date.now() - (c.at || 0) > 15000) loadTasks(G.tcat); if (G.tcat === 'earn') loadMicro(); },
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
        if (r.join) { openLink(r.join); return G.toast(t('pt_join')); } // channel task: join first, then tap again
        G.tpend[id] = { t: r.t, sig: r.sig, at: Date.now(), wait: r.wait };
        openLink(x.link);
        return draw(true);
      }
      var left = Math.ceil((p.at + p.wait * 1000 - Date.now()) / 1000);
      if (left > 0) return G.toast(t('tk_wait', { n: left }));
      claimTask(x, { t: p.t, sig: p.sig });
    },
    // "Add Task" button. Placeholder for now: set ADD_TASK: true in site-config.js to open the Create Task (Gram payment) page.
    ernopen: function () { G.tsub = 'earn'; draw(true); $('#view').scrollTop = 0; },
    tkopen: function () {
      if (!CFG0.ADD_TASK) return G.toast(t('addsoon'));
      G.tsub = 'create'; draw(true); loadMine();
    },
    tkguide: function () {
      G.shut();
      var d = document.createElement('div');
      d.className = 'modal'; d.setAttribute('data-a', 'shut');
      d.innerHTML = '<div class="sheet" data-a="keep" style="overflow-y:auto">' + guideV() + '<button class="bt sm c" style="width:100%;margin-top:12px" data-a="shut">' + esc(t('close')) + '</button></div>';
      $('#app').append(d);
    },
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
      var o = G.order;
      if (!o) return;
      // a normal https link works everywhere (the old ton:// link showed "not found" inside Telegram)
      var l = 'https://app.tonkeeper.com/transfer/' + encodeURIComponent(o.address) + '?amount=' + encodeURIComponent(o.nano) + '&text=' + encodeURIComponent(o.memo);
      try { if (TG && TG.openLink) return TG.openLink(l, { try_instant_view: false }); } catch (e) { /* fall through */ }
      window.open(l, '_blank', 'noopener');
    },
    tkcheck: async function () {
      var r = await call('tkcheck', { id: G.order && G.order.id });
      if (!r) return;
      if (r.paid) return tkDone(r);
      G.toast(t('cr_notyet'));
    },
    tkcancel: async function () {
      var r = await call('tkcancel', {});
      if (!r) return;
      if (r.paid) return tkDone(r);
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
    trfshow: async function () {
      var r = await call('traffy', { action: 'offers' });
      if (!r) return;
      trfAnswer(r);
    },
    trfcheck: async function () {
      var r = await call('traffy', { action: 'check' });
      if (!r) return;
      if (r.state) setState(r);
      if (r.status === 'paid') { Snd.play('coin'); G.toast(t('rew', { n: r.reward })); }
      trfAnswer(r);
    },
    trfopen: function (b) { var o = G.trf && G.trf.offers && G.trf.offers[Number(b.dataset.id)]; if (o) openLink(o.link); },
    slink: function () { openLink(new URL('go.html', location.href).href); },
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
      var fid = b.dataset.id;
      act('buy', { id: fid, qty: 1 }, function () { Snd.play('coin'); showCongrats(fid); });
    },
    buyfeed: function (b) { // buying with gold is instant: no ad
      var id = b.dataset.id, n = G.q['f_' + id] || 1, f = feedBy(id);
      if (G.busy || G.adBusy) return;
      if (st.coins < f.p * n) return G.toast(t('m_nocoins'));
      act('buyfeed', { id: id, qty: n }, function () { G.q['f_' + id] = 1; Snd.play('coin'); buyFx(id, n); });
    },
    // Free feed (feed shop): 1 ad = 1 feed. Only SHORT ads: Adsgram popup or Adexium popup (picked at random);
    // Giga Pub only when both have no ad. No Adsgram rewarded video here. A skipped ad gives nothing.
    adwatch: async function (b) {
      var id = b.dataset.id;
      if (G.busy || G.adBusy) return;
      G.adBusy = true;
      try {
        G.toast(t('tk_load'));
        await Api.post('/api/adstart', { id: id });
        var order = (Math.random() < 0.5 ? ['int', 'adexium'] : ['adexium', 'int']).concat('giga');
        var t0 = Date.now(), ok = false;
        for (var i = 0; i < order.length && !ok; i++) {
          var t1 = Date.now();
          ok = await oneAd(order[i]);
          // the feed is given only if the ad stayed 10 seconds
          if (ok && Ads.seen < CLAIM_MIN_MS) { G.adBusy = false; return G.toast(t('ad_short')); }
          // shown and closed too early: do not show another one
          if (!ok && ((order[i] === 'int' && Ads.intStart) || (order[i] === 'adexium' ? Ads.reason === 'closed' : Date.now() - t1 > 2500))) break;
        }
        if (!ok) { G.adBusy = false; return G.toast(t('adfail')); }
        var left = 8600 - (Date.now() - t0); // the server accepts no feed ad sooner than 8 seconds after the start
        if (left > 0) await new Promise(function (r) { setTimeout(r, left); });
        G.adBusy = false;
        act('adview', { id: id }, function () { Snd.play('coin'); });
      } catch (e) {
        G.toast(I18N.msg(e.message) || 'Something went wrong');
      }
      G.adBusy = false;
    },
    // Daily reward ads: Adsgram (10/day, 10 gold) and Giga Pub (15/day, 5 gold). The server checks the daily limit and the watch time.
    adtwatch: async function (b) {
      var id = b.dataset.id, c = (CFG.adTasks || {})[id];
      if (!c || G.busy || G.adBusy) return;
      if (todayN(st.adk || {}, id) >= c.max) return G.toast(t('adt_done'));
      G.adBusy = true;
      try {
        G.toast(t('tk_load'));
        await Api.post('/api/adtstart', { id: id });
        var ok = await Ads.watch(id);
        G.adBusy = false;
        if (!ok) return G.toast(Ads.reason ? t('adx_' + Ads.reason) : t('adfail'));
        act('adtview', { id: id }, function () { Snd.play('coin'); });
      } catch (e) {
        G.toast(I18N.msg(e.message) || 'Something went wrong');
      }
      G.adBusy = false;
    },
    // Giga Pub smart link: 1st tap opens the link, after SL_WAIT_MS the same button becomes "Claim"
    adtlink: async function (b) {
      var id = b.dataset.id, c = (CFG.adTasks || {})[id], url = CFG0W().GIGA_LINK;
      if (!c || !url || G.busy || G.adBusy) return;
      if (todayN(st.adk || {}, id) >= c.max) return G.toast(t('adt_done'));
      if (G.sl) {
        if (G.sl.until - Date.now() > 0) return G.toast(t('adt_sl_wait'));
        G.sl = null;
        return act('adtview', { id: id }, function () { Snd.play('coin'); });
      }
      G.adBusy = true;
      try {
        await Api.post('/api/adtstart', { id: id });
        G.sl = { until: Date.now() + SL_WAIT_MS };
        try { if (window.Telegram.WebApp.openLink) window.Telegram.WebApp.openLink(url); else window.open(url, '_blank'); } catch (e) { window.open(url, '_blank'); }
        draw(true);
      } catch (e) {
        G.toast(I18N.msg(e.message) || 'Something went wrong');
      }
      G.adBusy = false;
    },
    adtsp: function () { Api.post('/api/adtstart', { id: 'adtask' }).catch(function () { /* limit reached */ }); },
    // 7-day login bonus popup: claim today's gold
    dlclaim: function () { G.shut(); act('daily', {}, function () { Snd.play('coin'); }); },
    // pagination: client-side lists ("hist:2" = list "hist", page 3) and the server-side Tasks list (page number only)
    pgset: function (b) { var a = String(b.dataset.id).split(':'); PG[a[0]] = Number(a[1]) || 0; draw(true); },
    tpage: function (b) { var c = G.tl[G.tcat] = G.tl[G.tcat] || {}; c.page = Math.max(0, Number(b.dataset.id) || 0); loadTasks(G.tcat); },
    // tap a pond: its feeding window
    openpond: function (b) {
      if (!by(b.dataset.id)) return;
      G.sel = b.dataset.id;
      var d = document.createElement('div');
      d.className = 'modal'; d.id = 'psheet';
      d.setAttribute('data-a', 'shut');
      d.innerHTML = '<div class="sheet" data-a="keep">' + sheetHTML() + '</div>';
      $('#app').append(d);
    },
    // Feeding: a short ad first (Adsgram / Giga Pub). The fish are fed even if no ad could be shown.
    feedpond: async function (b) {
      var id = b.dataset.id;
      if (G.busy || G.adBusy) return;
      if (CFG.adsOn) {
        G.adBusy = true;
        G.toast(t('tk_load'));
        try { await cheapAd(); } catch (e) { /* no ad: feed anyway */ }
        G.adBusy = false;
      }
      act('feedpond', { pond: id }, function () { Snd.play('eat'); G.shut(); });
    },
    // Collect one pond: an ad first. Ponds 1-3: Adsgram popup or Giga Pub (picked at random, the other one if it has no ad).
    // Ponds 4-6: Adsgram rewarded ad; Adsgram itself tells our server it was watched.
    collect: async function (b) {
      var id = b.dataset.id;
      if (G.busy || G.adBusy || pondState(id) !== 'ready') return;
      G.adBusy = true;
      try {
        if (CFG.adsOn) {
          G.toast(t('tk_load')); // react to the tap at once
          var pad = Api.post('/api/pondad', { pond: id }); // the ad starts loading at the same time, not after this
          pad.catch(function () { /* handled below */ });
          var ok = false, s2s = (CFG.s2sPonds || []).indexOf(id) >= 0, res1 = '';
          if (s2s) ok = await Ads.reward(CFG0W().ADSGRAM_POND_BLOCK || CFG0W().ADSGRAM_BLOCK);
          else { res1 = await claimAd(); ok = res1 !== 'fail'; } // no time limit for a collect: closing the ad also counts
          if (!ok) { G.adBusy = false; return G.toast(t('adfail')); }
          await pad;
        }
        var res = null;
        for (var k = 0; !res; k++) {
          try { res = await Api.post('/api/collect', { pond: id }); }
          catch (e) {
            if (e.code !== 'no_ad' || k >= 5) throw e; // Adsgram's confirmation can arrive a few seconds late
            await new Promise(function (r) { setTimeout(r, 2000); });
          }
        }
        setState(res);
        Snd.play('coin');
        G.toast(String(res.message).replace(/^\+(\d+) POND$/, '+$1 $POND'));
        G.shut();
      } catch (e) {
        G.toast(I18N.msg(e.message) || 'Something went wrong');
      }
      G.adBusy = false;
      draw();
    },
    // gear button: sound (language is in the Profile menu)
    settings: function () {
      var d = document.createElement('div');
      d.className = 'modal'; d.setAttribute('data-a', 'shut');
      d.innerHTML = '<div class="sheet" data-a="keep"><h3>⚙️</h3>' +
        '<button class="bt sm c" style="width:100%" ' + tg('snd') + '>' + IC_SND() + ' ' + esc(t('sound')) + '</button>' +
        '<button class="bt sm c" style="width:100%;margin-top:10px" data-a="shut">' + esc(t('close')) + '</button></div>';
      $('#app').append(d);
    },
    news: function () {
      var url = CFG0.NEWS || ('https://t.me/' + CFG0.BOT);
      try { if (window.Telegram.WebApp.openTelegramLink) return window.Telegram.WebApp.openTelegramLink(url); } catch (e) { /* ignore */ }
      window.open(url, '_blank');
    },
    tofish: function () { G.shut(); G.shop = 'fish'; G.go({ dataset: { id: 'fish' } }); },
    toshop: function () { G.shut(); G.shop = 'feed'; G.go({ dataset: { id: 'fish' } }); },
    withdraw: function () {
      var a = ($('#wa').value || '').trim(), n = Math.floor(Number($('#wn').value));
      if (!a) return G.toast(t('wdaddr'));
      if (!(n >= CFG.minWithdraw)) return G.toast(t('wdmin', { n: pnum(CFG.minWithdraw) }));
      if (n > st.pnd) return G.toast(t('m_nopond'));
      act('withdraw', { address: a, amount: n }, function () { G.shut(); });
    },
    cvmin: function () { $('#cg').value = CFG.convert.min; cvCalc(); },
    cvmax: function () { $('#cg').value = Math.floor(st.coins); cvCalc(); },
    convert: function () {
      var c = CFG.convert, n = Math.floor(Number($('#cg').value));
      if ((st.friends || 0) < c.refs) return G.toast(t('cv_needref', { n: c.refs - (st.friends || 0) }));
      if (!(n >= c.min)) return G.toast(t('cv_minmsg', { n: num(c.min) }));
      if (n > st.coins) return G.toast(t('m_nocoins'));
      act('convert', { gold: n }, function () { Snd.play('coin'); G.shut(); });
    },
    wall: function () { $('#wn').value = Math.floor(st.pnd); wdCalc(); },
    wdmin: function () { $('#wn').value = CFG.minWithdraw; wdCalc(); },
    wdhalf: function () { $('#wn').value = Math.floor(st.pnd / 2); wdCalc(); },
    wdpaste: function () {
      var fill = function (v) { var a = $('#wa'); if (a && v) a.value = String(v).trim(); };
      try { if (navigator.clipboard && navigator.clipboard.readText) return navigator.clipboard.readText().then(fill, function () { G.toast(t('wd_pastefail')); }); } catch (e) { /* fall through */ }
      G.toast(t('wd_pastefail'));
    },
    daily: function () { if (st.lastDay !== today()) act('daily', {}, function () { Snd.play('coin'); }); },
    task: function (b) {
      var id = b.dataset.id;
      if (st.done[id]) return;
      if (id === 'news') { // open the channel, wait a few seconds, then claim
        var p = G.tpend.news;
        if (!p) {
          G.tpend.news = { at: Date.now(), wait: 5 };
          openLink(newsLink());
          return draw(true);
        }
        var left = Math.ceil((p.at + p.wait * 1000 - Date.now()) / 1000);
        if (left > 0) return G.toast(t('tk_wait', { n: left }));
        return act('task', { id: id }, function () { delete G.tpend.news; Snd.play('coin'); });
      }
      if (taskReady(id)) act('task', { id: id }, function () { Snd.play('coin'); });
      else G.go({ dataset: { id: id === 'feed' ? 'pond' : id === 'three' ? 'fish' : 'friends' } });
    },
    // Promo code: an Adsgram ad plays first (rewarded block, then the popup block). If the ad was shown and skipped, the code is not used.
    // No ad available right now -> a message asks the player to try again in a moment (same as Gram Edge Farm).
    promo: async function (btn) {
      var inp = $('#pc');
      var v = ((inp && inp.value) || '').trim();
      if (!v) return G.toast(t('code'));
      if (G.busy || G.adBusy) return; // second tap while claiming: ignored on purpose (button already shows "Claiming...")
      G.adBusy = true;
      // the button shows what is happening, so the player never taps 2-3 times wondering if it worked
      var old = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.classList.add('wt'); btn.textContent = t('pc_wait'); }
      var ok = false, shown = false;
      try {
        var order = ['reward', 'popup'];
        for (var i = 0; i < order.length && !ok; i++) {
          var t0 = Date.now();
          ok = order[i] === 'reward' ? await Ads.watch('adsgram') : await Ads.interstitial();
          if (ok && order[i] === 'popup' && Ads.seen < CLAIM_MIN_MS) { ok = false; shown = true; break; }
          if (!ok && Date.now() - t0 > 2500) { shown = true; break; }
        }
      } catch (e) { /* no ad: go on */ }
      G.adBusy = false;
      var restore = function () { if (btn && btn.isConnected) { btn.disabled = false; btn.classList.remove('wt'); btn.textContent = old; } };
      if (!ok && shown) { restore(); return G.toast(t('adfail')); } // ad was shown but skipped: no code
      // no ad available at all (e.g. no ads in the player's country): the code is still given // like Gram Edge Farm: the code is used only after an ad was watched
      var failed = true;
      await act('promo', { code: v }, function (r) {
        failed = false;
        Snd.play('coin');
        G.shut();
        var m = /^\+(\d[\d,]*) (coins|\$?POND)$/.exec(String(r.message || ''));
        showPromoCongrats(m ? /POND/.test(m[2]) ? 'pond' : 'gold' : '', m ? m[1] : '');
      });
      if (failed) restore();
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
    gmopen: function () {
      if (gm || !CFG.game || !CFG.game.on) return;
      G.shut();
      var d = document.createElement('div');
      d.className = 'gmo';
      $('#app').append(d);
      gm = { el: d, raf: 0, busy: false };
      gmHome('');
    },
    gmplay: function () { gmPlay(); },
    gmclose: function () { gmClose(); draw(true); },
    keep: function () { /* tapping inside the sheet does nothing */ },
    shut: function () { var m = $('.modal'); if (m) m.remove(); },
    setlang: function (b) {
      I18N.set(b.dataset.id);
      G.shut();
      drawBar();
      draw(true);
    },
    // ----- profile page: Promo / Withdraw / Deposit open as sheets -----
    sheet: function (b) { openSheet(b.dataset.id); },
    wdads: function () { G.shut(); G.tab = 'task'; G.tcat = 'daily'; G.tsub = ''; drawBar(); draw(true); $('#view').scrollTop = 0; loadTasks('daily'); },
    toref: function () { G.shut(); G.go({ dataset: { id: 'friends' } }); },
    support: function () {
      var url = CFG0.SUPPORT || ('https://t.me/' + CFG0.BOT);
      try { if (TG && TG.openTelegramLink) return TG.openTelegramLink(url); } catch (e) { /* ignore */ }
      window.open(url, '_blank');
    },
    about: function () { openSheet('about'); },
    privacy: function () { // Privacy Policy page (privacy.html lives next to index.html)
      var url = (CFG0.PRIVACY && /^https?:/.test(CFG0.PRIVACY)) ? CFG0.PRIVACY : new URL('privacy.html', location.href).href;
      try { if (TG && TG.openLink) return TG.openLink(url); } catch (e) { /* ignore */ }
      window.open(url, '_blank');
    },
    ch: function (b) {
      var url = (CFG0.LINKS || {})[b.dataset.id];
      if (!url) return;
      try { if (TG && TG.openTelegramLink) return TG.openTelegramLink(url); } catch (e) { /* ignore */ }
      window.open(url, '_blank');
    },
    retry: function () { boot(); }
  };

  // a task logo link that does not load: show the normal icon instead of a broken picture
  document.addEventListener('error', function (e) {
    var i = e.target;
    if (i && i.tagName === 'IMG' && i.parentNode && i.parentNode.classList && i.parentNode.classList.contains('lg2')) { i.parentNode.className = 'tic e'; i.parentNode.textContent = '⭐'; }
  }, true);
  document.addEventListener('pointerdown', function () { Snd.unlock(); }, { once: true });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-a]');
    if (!b || b.disabled) return;
    var a = b.dataset.a;
    if (a !== 'keep' && a !== 'shut' && a !== 'feed' && a !== 'collect' && a !== 'snd') Snd.play('click');
    if (a === 'keep') return;
    if (Object.prototype.hasOwnProperty.call(G, a) && typeof G[a] === 'function') G[a](b);
  });

  // Adsgram Task component events (reward when the sponsor task is done)
  var spBusy = false;
  document.addEventListener('reward', async function (e) {
    var el = e.target;
    if (!el || el.tagName !== 'ADSGRAM-TASK' || spBusy) return;
    spBusy = true;
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    try {
      var r = null;
      for (var i = 0; !r; i++) {
        try { r = await Api.post('/api/adtview', { id: 'adtask' }); }
        catch (err) {
          if ((err.code !== 'no_ad' && err.code !== 'ad_fast') || i >= 5) throw err;
          // the start was not written down (or Adsgram's confirmation is late): write it again and retry
          if (err.code === 'no_ad') await Api.post('/api/adtstart', { id: 'adtask' });
          await wait(1200 + i * 600);
        }
      }
      setState(r);
      Snd.play('coin');
      G.toast(t('rew', { n: (CFG.adTasks || {}).adtask.reward }));
      draw(true);
    } catch (err) {
      G.toast(I18N.msg(err.message) || 'Something went wrong');
    }
    spBusy = false;
  }, true);
  ['onError', 'onTooLongSession'].forEach(function (name) {
    document.addEventListener(name, function (e) {
      var el = e.target;
      if (!el || el.tagName !== 'ADSGRAM-TASK') return;
      G.toast(name === 'onError' ? t('adfail') : t('sp_reopen'));
    }, true);
  });
  document.addEventListener('onBannerNotFound', function (e) {
    var el = e.target;
    if (!el || el.tagName !== 'ADSGRAM-TASK') return;
    var box = el.parentNode; if (box) { el.remove(); box.insertAdjacentHTML('beforeend', '<div class="adsp-done">' + esc(t('adt_sp_none')) + '</div>'); }
  }, true);

  // ---------- Pagination ----------
  // PG keeps the current page of each list (0 = first page). pgSlice cuts one page out of a list, pgBar draws the Prev / Next bar.
  var PG = {};
  function pgSlice(key, list, per) {
    var pages = Math.max(1, Math.ceil(list.length / per));
    var p = Math.min(Math.max(0, PG[key] || 0), pages - 1);
    PG[key] = p;
    return { items: list.slice(p * per, p * per + per), p: p, pages: pages };
  }
  // action = 'pgset' (id = "key:page") or 'tpage' (id = page, for the Tasks list that the server cuts into pages)
  function pgBar(action, prefix, p, pages) {
    if (pages <= 1) return '';
    return '<div class="pgn"><button ' + (p > 0 ? tg(action, prefix + (p - 1)) : 'disabled') + ' aria-label="prev">‹</button>' +
      '<span>' + esc(t('pg_of', { a: p + 1, b: pages })) + '</span>' +
      '<button ' + (p < pages - 1 ? tg(action, prefix + (p + 1)) : 'disabled') + ' aria-label="next">›</button></div>';
  }

  // ---------- 7-day login bonus popup ----------
  // Shown when the game opens (once per day) if today's gold is not taken yet. The server decides the real reward (lib-game.js daily()).
  function loginDay() {
    var y = new Date(now() - 86400000).toISOString().slice(0, 10);
    return st.lastDay === y ? (st.streak % 7) + 1 : 1;
  }
  function showLoginBonus() {
    var R = CFG.daily || [], cur = loginDay();
    G.shut();
    var d = document.createElement('div');
    d.className = 'modal'; d.id = 'dlm'; d.setAttribute('data-a', 'shut');
    d.innerHTML = '<div class="sheet dl" data-a="keep"><div class="dl-i">🎁</div><h3>' + esc(t('dl_title')) + '</h3><p>' + esc(t('dl_sub')) + '</p>' +
      '<div class="dl-g">' + R.map(function (r, i) {
        var k = i + 1;
        return '<div class="dl-d' + (k === 7 ? ' big' : '') + (k < cur ? ' got' : k === cur ? ' now' : '') + '"><small>' + esc(t('day', { n: k })) + '</small><span>' + (k < cur ? '✓' : '🪙') + '</span><b>' + num(r) + '</b></div>';
      }).join('') + '</div>' +
      '<div class="dl-t">' + esc(t('dl_today', { n: num(R[cur - 1] || 0) })) + '</div>' +
      '<button class="bt y" style="width:100%" data-a="dlclaim">' + esc(t('dl_claim')) + '</button>' +
      '<button class="bt sm c" style="width:100%;margin-top:8px" data-a="shut">' + esc(t('dl_later')) + '</button></div>';
    $('#app').append(d);
  }
  function afterDraw() {
    if (!st || st.locked || !CFG || !Array.isArray(CFG.daily) || CFG.daily.length !== 7) return;
    if ($('.modal') || G.dlDay === today()) return; // never cover another popup; ask only once a day
    G.dlDay = today();
    if (st.lastDay !== today()) showLoginBonus();
  }
  // extra CSS: Add Task page in the game theme, login bonus popup, pager, special ad
  (function () {
    var c = document.createElement('style'); c.id = 'pm2-css';
    c.textContent = '.pg.cr{--ink:#3a2a14;--mute:#7a6a48;--card:#fff8e2;--cardb:#d9b97a;min-height:100%;background:radial-gradient(ellipse 70px 24px at 12% 4%,#fffc 0 98%,#0000),radial-gradient(ellipse 90px 26px at 78% 6%,#fffc 0 98%,#0000),linear-gradient(#59c3ff 0,#9ad9ff 150px,#8fd3ff 300px,#cfeeff 100%);color:var(--ink)}' +
      '.pg.cr .bd>b{display:block;margin:6px 4px 0;color:#fff;text-shadow:0 2px 0 #0b4f8f,0 0 6px #0b4f8f88}' +
      '.pg.cr .cd{border:3px solid #fff6d8;border-radius:24px;background:linear-gradient(#fff9e8,#fbefd0);box-shadow:0 4px 0 #0a4a2a33,0 0 0 2px #e6c986}' +
      '.pg.cr .inp{background:#fff;border:2px solid #e0c68a;color:#3a2a14}.pg.cr .inp::placeholder{color:#a8976f}' +
      '.pg.cr .seg{background:#fff6dc;border-color:#e0c68a}.pg.cr .seg button.on{background:linear-gradient(#7be04a,#2fa817);box-shadow:0 3px 0 #1f7a10;text-shadow:0 2px 0 #1f7a10}' +
      '.pg.cr .pk{background:#fff;border-color:#e0c68a}.pg.cr .pk.on{border-color:#3fb02a;background:#e4f7cf}.pg.cr .pk small{color:#7a6a48}' +
      '.pg.cr .how{background:#fff8dc;border-color:#e0c68a;color:#5a4a28}.pg.cr .note{color:#7a6a48}' +
      '.pg.cr .tk .ic{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#fff;font-size:22px}' +
      '.cbox{border:3px solid #fff6d8;border-radius:22px;background:linear-gradient(#fff9e8,#fbefd0);box-shadow:0 4px 0 #0a4a2a33,0 0 0 2px #e6c986;padding:12px;margin-bottom:14px}.cbox .inp{width:100%;box-sizing:border-box;margin:0}' +
      '.chd{display:flex;align-items:center;gap:8px;margin-bottom:10px}.chd i{flex:none;width:28px;height:28px;border-radius:50%;background:linear-gradient(#5fc0ff,#1673d6);color:#fff;font:400 17px/28px var(--hf);font-style:normal;text-align:center}.chd b{font:400 19px var(--hf);color:#3a2a14}' +
      '.ctys{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px}.cty,.cpk{border:3px solid #e0c68a;border-radius:18px;background:#fff;color:#3a2a14;cursor:pointer;min-width:0}' +
      '.cty{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px;font:800 13px Nunito,sans-serif}.cty i{font-style:normal;font-size:30px}' +
      '.cpks{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px;padding-top:6px}.cpk{position:relative;display:flex;flex-direction:column;align-items:center;gap:5px;padding:16px 6px 10px}.cpk:last-child:nth-child(odd){grid-column:span 2}' +
      '.cpk span{font:900 14px Nunito,sans-serif}.cpk b{font:400 19px var(--hf);color:#fff;background:linear-gradient(#ffb02e,#e8790a);border-radius:99px;padding:3px 14px}.cpk small{font:800 11px Nunito,sans-serif;color:#7a6a48}' +
      '.cpk em{position:absolute;top:-10px;left:50%;transform:translateX(-50%);white-space:nowrap;font:900 10px Nunito,sans-serif;font-style:normal;background:#e8491c;color:#fff;border-radius:99px;padding:2px 8px}.cpk em.g{background:#1f9a14}' +
      '.cty.on,.cpk.on{border-color:#2fa817;background:#e4f7cf;box-shadow:0 0 0 3px #9be57a}' +
      '.ebar{display:flex;align-items:center;gap:10px;width:100%;margin:10px 0 2px;padding:9px 12px;border:3px solid #fff;border-radius:20px;background:linear-gradient(#ff6a5b,#d9271c);box-shadow:0 4px 0 #8f140c;color:#fff;text-align:start;cursor:pointer;flex:none}' +
      '.ebar i{font-style:normal;font-size:28px}.ebar span{flex:1;display:flex;flex-direction:column;min-width:0}.ebar b{font:400 21px var(--hf)}.ebar small{font:800 11.5px Nunito,sans-serif;opacity:.95}.ebar u,.ecd u{text-decoration:none;font:900 10px Nunito,sans-serif;border-radius:99px;padding:3px 9px;background:#ffe27a;color:#7a4a00;white-space:nowrap}' +
      '.ecds{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.ecd{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 8px;border:3px solid #fff6d8;border-radius:22px;background:#fff9e8;box-shadow:0 4px 0 #0a4a2a33;text-align:center}.ecd i{font-style:normal;font-size:36px}.ecd b{font:900 13px Nunito,sans-serif;color:#3a2a14}' +
      '.sheet.dl{text-align:center}.sheet.dl h3{margin:2px 0 4px;font:400 26px var(--hf);color:#2c7a12}.sheet.dl p{margin:0 0 12px;font:800 14px/1.4 Nunito,sans-serif;color:#5a4a28}' +
      '.dl-i{font-size:60px;line-height:1;animation:dlbob 1.6s ease-in-out infinite}@keyframes dlbob{50%{transform:translateY(-6px)}}.dl-g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px}' +
      '.dl-d{border:2px solid #e0c68a;border-radius:14px;background:#fff;padding:6px 2px 5px;display:flex;flex-direction:column;align-items:center;gap:1px;font:800 12px Nunito,sans-serif;color:#7a6a48}.dl-d span{font-size:22px;line-height:1.2}.dl-d b{font:400 20px var(--hf);color:#b8560a}' +
      '.dl-d.big{grid-column:span 2;background:linear-gradient(#fff6d6,#fde8a8);border-color:#f0b83a}.dl-d.got{background:#e4f7cf;border-color:#6fc24a;color:#2c7a12}.dl-d.got span,.dl-d.got b{color:#2c7a12}' +
      '.dl-d.now{background:linear-gradient(#fff3b8,#ffd24d);border-color:#f0a30a;box-shadow:0 0 0 3px #ffe38a;transform:scale(1.05)}.dl-t{margin-bottom:12px;font:800 15px Nunito,sans-serif;color:#2c7a12}' +
      '.pgn{display:flex;align-items:center;justify-content:center;gap:12px;margin:8px 0 14px}.pgn span{min-width:96px;text-align:center;padding:6px 12px;border-radius:999px;background:#fff;color:#14407a;font:800 14px Nunito,sans-serif;box-shadow:0 2px 0 #0003}' +
      '.pgn button{width:38px;height:38px;border-radius:50%;border:3px solid #fff;background:linear-gradient(#5fc0ff,#1e86d8);color:#fff;font:400 24px/1 var(--hf);box-shadow:0 3px 0 #0a4a8a;cursor:pointer;padding:0}.pgn button:active{transform:translateY(2px)}.pgn button[disabled]{filter:grayscale(1);opacity:.45;box-shadow:none;cursor:default}' +
      '.adsp{background:linear-gradient(#fff,#eef6ff);border:3px solid #fff;border-radius:26px;box-shadow:0 4px 0 #0b4f8f44;padding:12px 14px;margin-bottom:12px}' +
      '.adsp-h{display:flex;align-items:center;gap:12px}.adsp-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}.adsp-t b{font:800 18px Nunito,sans-serif;color:#16356e}.adsp-t em{font-style:normal;font:800 14px Nunito,sans-serif;color:#5a7aa5}' +
      '.adsp adsgram-task{display:block;margin-top:10px;--adsgram-task-font-size:15px;--adsgram-task-button-width:116px;--adsgram-task-icon-title-gap:10px;background:#14407a;border-radius:18px;padding:8px 10px;color:#fff;--tg-theme-text-color:#fff;--tg-theme-hint-color:#cfe4ff;--tg-theme-bg-color:#14407a}.adsp adsgram-task .adk-r{color:#ffd75a}' +
      '.adsp adsgram-task .adk-b{min-width:108px;min-height:46px;font-size:19px;white-space:nowrap;border:2px solid #fff;text-shadow:0 1px 2px #0008}.adsp adsgram-task .adk-cl{background:linear-gradient(#ffc93c,#f08a00);box-shadow:0 4px 0 #a85a00}' +
      '.adk-b{border:0;border-radius:14px;padding:9px 12px;color:#fff;font:400 18px var(--hf);background:linear-gradient(#7be04a,#2fa817);box-shadow:0 4px 0 #1f7a10;cursor:pointer}.adk-r{font:800 14px Nunito,sans-serif;color:#b06f00}.adk-d{font:400 22px var(--hf);color:#2fa817}' +
      '.adsp-done{margin-top:10px;text-align:center;font:800 14px Nunito,sans-serif;color:#5a7aa5}';
    document.head.appendChild(c);
  })();

  // ---------- screens ----------
  var NAV = { pond: 'ui-n_pond.png', fish: 'ui-n_fish.png', task: 'ui-n_task.png', friends: 'ui-n_friends.png', profile: 'ui-n_profile.svg' };
  // red number on the Tasks icon: daily reward + tasks that can be claimed now
  function taskBadge() {
    var n = 0;
    (CFG.tasks || []).forEach(function (x) { if ((x.id === 'inv1' || x.id === 'inv3') && !st.done[x.id] && taskReady(x.id)) n++; });
    return n;
  }
  function drawBar() {
    var b = taskBadge();
    $('#bar').innerHTML = TABS.map(function (x) {
      return '<button class="' + (x[0] === G.tab ? 'on' : '') + '" ' + tg('go', x[0]) + '><span class="ni"><img alt="" src="' + NAV[x[0]] + '">' +
        (x[0] === 'friends' && b ? '<i class="bdg">' + b + '</i>' : '') + '</span>' + esc(t(x[2])) + '</button>';
    }).join('');
  }

  var FARM_BG = 'data:image/webp;base64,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';
  var POND_BG = 'data:image/webp;base64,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';
  function pondBtn(id) {
    var k = pondState(id), p = pondOf(id), f = by(id);
    if (k === 'ready') return '<button class="pbt go" ' + tg('collect', id) + '>' + esc(t('collect')) + ' <img alt="" src="ui-i_pond.png">+' + pnum(p.rw) + '</button>';
    if (k === 'work') return '<button class="pbt wait" ' + tg('openpond', id) + '>' + (inPond(id) > (p.n || 0) ? '🌾 ' : '⏳ ') + '<span data-pt="' + p.until + '">' + hms(p.until - now()) + '</span></button>';
    if (k === 'hungry') return '<button class="pbt feed" ' + tg('openpond', id) + '>🌾 ' + esc(t('feed')) + '</button>';
    if (!limitOf(id)) return '<button class="pbt wait" ' + tg('openpond', id) + '>🔒 ' + esc(t('pond_closed')) + '</button>';
    return '<button class="pbt buy" ' + tg('tofish') + '>🛒 ' + esc(t('buyfish')) + '</button>';
  }
  function pondCard(f, i) {
    var id = f.id, k = pondState(id), n = inPond(id), face = k === 'hungry' ? '😟' : k === 'empty' ? '' : '😊';
    var swim = '';
    for (var j = 0; j < Math.min(n, 3); j++) {
      swim += '<span class="sw s' + j + '" style="animation-duration:' + (7 + j * 2 + i % 3) + 's;animation-delay:-' + (j * 2.7 + i) + 's"><img alt="" src="' + f.h + '"></span>';
    }
    return '<div class="pc st-' + k + '"><button class="pa" ' + tg('openpond', id) + ' aria-label="' + esc(fname(f)) + '"><img class="pbg" alt="" src="' + POND_BG + '">' + swim +
      '<span class="pn">' + (i + 1) + ' · ' + esc(fname(f)) + ' <b>' + (n - rented(id).length) + '/' + limitOf(id) + (rented(id).length ? ' +' + rented(id).length + '⏳' : '') + '</b></span>' + (face ? '<span class="pmood">' + face + '</span>' : '') + '</button>' + pondBtn(id) + '</div>';
  }
  function pondV() {
    var pill = function (cls, icon, id, val, label) {
      return '<div class="fp ' + cls + '"><img alt="" src="' + icon + '"><span><b id="' + id + '">' + val + '</b><small>' + esc(label) + '</small></span></div>';
    };
    return '<div class="farm"><div class="fh"><img class="fbg" alt="Pond Master" src="' + FARM_BG + '">' +
      '<button class="fgear" ' + tg('settings') + ' aria-label="settings">⚙️</button>' +
      '<button class="ftg" ' + tg('news') + ' aria-label="telegram">✈️</button>' +
      pill('g', 'ui-i_gold.png', 'hc', short(st.coins), t('gold')) + pill('p', 'ui-i_pond.png', 'hp', short(st.pnd), '$Pond') +
      pill('f', 'ui-i_fish.png', 'hf', fishIn() + '/' + CFG.maxFish, t('fish')) +
      '<button class="evb" ' + tg('evopen') + '><i>🏆</i><span>Event</span>' + (evReady() ? '<b></b>' : '') + '</button>' + gmFab() + '<button class="spb" ' + tg('sponsorgo') + '><i>💰</i><span>' + esc(t('c_earn')) + '</span></button></div>' +
      '<div class="pgrid">' + FISH.map(pondCard).join('') + '</div>' + sevFab() + '</div>';
  }

  // ---------- shop page (Fish tab + Feed tab) ----------
  // "for Clownfish": which fish eats this feed
  var feedFor = function (fid) { var id = Object.keys(CFG.feedOf || {}).filter(function (k) { return CFG.feedOf[k] === fid; })[0]; return id && by(id) ? esc(t('pond_for', { n: fname(by(id)) })) : ''; };
  var FEED_BAG = {
    normal: ['#2f86e8', '#1a4f9c', '#ffd24d'], silver: ['#9fb0c0', '#5d7186', '#ffffff'], platinum: ['#9a5cf0', '#5a2aa8', '#ffd24d'],
    diamond: ['#ef5a36', '#a5260f', '#ffd24d'], crystal: ['#35b955', '#1a7430', '#ffd24d'], legend: ['#ffb42a', '#b36a00', '#ffffff']
  };
  var bag = function (id) {
    var c = FEED_BAG[id] || FEED_BAG.normal;
    return '<svg viewBox="0 0 100 104" aria-hidden="true"><path d="M20 16h50l5 70q0 7-7 7H22q-7 0-7-7z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M20 16h50l-1.5 12-9-5-9 5-9-5-9 5-9-5z" fill="' + c[1] + '"/><circle cx="43" cy="55" r="17" fill="#ffffffcc" stroke="' + c[1] + '" stroke-width="2"/>' +
      '<ellipse cx="42" cy="55" rx="9" ry="6.5" fill="' + c[2] + '" stroke="' + c[1] + '" stroke-width="1.6"/><path d="M50 55l8-6v12z" fill="' + c[2] + '" stroke="' + c[1] + '" stroke-width="1.6" stroke-linejoin="round"/><circle cx="38" cy="53" r="1.8" fill="#222"/>' +
      '<path d="M28 8l5 5 5-7 5 7 5-5-2 9H30z" fill="#ffd24d" stroke="#b36a00" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M44 80q0 20 20 20t20-20z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"/><ellipse cx="64" cy="80" rx="22" ry="8" fill="#8b4a1b" stroke="' + c[1] + '" stroke-width="3"/>' +
      '<circle cx="55" cy="78" r="3.2" fill="#5a2a0a"/><circle cx="65" cy="76" r="3.2" fill="#6e3a12"/><circle cx="74" cy="79" r="3.2" fill="#5a2a0a"/><circle cx="60" cy="83" r="2.8" fill="#6e3a12"/><circle cx="70" cy="83" r="2.8" fill="#5a2a0a"/></svg>';
  };
  var SH = {
    cart: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 5h5l3 15h14l3-10H9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="13" cy="26" r="2.6" fill="#fff"/><circle cx="23" cy="26" r="2.6" fill="#fff"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#1d4f8f" stroke-width="2.4"/><path d="M12 7v5l3.5 2" fill="none" stroke="#1d4f8f" stroke-width="2.4" stroke-linecap="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></svg>',
    leaf: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 34C4 16 16 6 36 6c0 18-10 30-30 30z" fill="#4cc23a" stroke="#1f7a1a" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 34C14 22 22 16 32 10" fill="none" stroke="#1f7a1a" stroke-width="2.2" stroke-linecap="round"/></svg>',
    fishT: '<svg viewBox="0 0 40 28" aria-hidden="true"><ellipse cx="17" cy="14" rx="13" ry="9" fill="#6aa8ff" stroke="#1b4a9c" stroke-width="2.2"/><path d="M28 14l10-8v16z" fill="#4a86e8" stroke="#1b4a9c" stroke-width="2.2" stroke-linejoin="round"/><circle cx="11" cy="12" r="2.6" fill="#fff" stroke="#1b4a9c" stroke-width="1.4"/><circle cx="10.5" cy="12" r="1.2" fill="#14233a"/></svg>',
    wheat: '<svg viewBox="0 0 40 32" aria-hidden="true"><path d="M20 30V10" stroke="#d9a21a" stroke-width="2.6" stroke-linecap="round"/><g fill="#f5c542" stroke="#a3730c" stroke-width="1.8"><ellipse cx="20" cy="6" rx="3.6" ry="5.4"/><ellipse cx="13" cy="12" rx="3.2" ry="5" transform="rotate(-35 13 12)"/><ellipse cx="27" cy="12" rx="3.2" ry="5" transform="rotate(35 27 12)"/><ellipse cx="13.5" cy="20" rx="3.2" ry="5" transform="rotate(-35 13.5 20)"/><ellipse cx="26.5" cy="20" rx="3.2" ry="5" transform="rotate(35 26.5 20)"/></g></svg>',
    house: '<svg viewBox="0 0 80 64" aria-hidden="true"><path d="M6 60h68V30H6z" fill="#e8c28a" stroke="#6a3a10" stroke-width="2.5"/><path d="M0 32L40 6l40 26z" fill="#c4642a" stroke="#6a3a10" stroke-width="2.5" stroke-linejoin="round"/><rect x="33" y="40" width="14" height="20" rx="2" fill="#7a4a22" stroke="#4a2810" stroke-width="2"/><rect x="12" y="38" width="12" height="11" fill="#9fdcff" stroke="#4a2810" stroke-width="2"/><rect x="56" y="38" width="12" height="11" fill="#9fdcff" stroke="#4a2810" stroke-width="2"/></svg>'
  };

  function fishV() {
    var isFeed = G.shop === 'feed';
    var ttl = isFeed ? t('feedshopt') : t('shop'), sub = isFeed ? t('feedshopsub') : t('shopsub');
    var words = String(ttl).split(' '), h1 = words.length > 1 ? '<h1 class="two">' + esc(words[0]) + '<br><b>' + esc(words.slice(1).join(' ')) + '</b></h1>' : '<h1>' + esc(ttl) + '</h1>';
    var topH = '<div class="top"><div class="mas"><img alt="" src="' + by('clown').h + '"><i></i></div>' +
      '<div class="sign"><span class="lf l">' + SH.leaf + '</span><span class="lf r">' + SH.leaf + '</span>' + h1 + '<div class="rbn">' + esc(sub) + '</div></div>' +
      '<div class="hs">' + SH.house + '</div>' +
      '<button class="x" ' + tg('go', 'pond') + ' aria-label="close">' + SH.x + '</button></div>';
    var cur = '<div class="cur"><div class="cpl"><img alt="" src="ui-i_gold.png"><b>' + short(st.coins) + '</b><button ' + tg('go', 'profile') + ' aria-label="+">+</button></div>' +
      '<div class="cpl g2"><img alt="" src="ui-i_pond.png"><b><small>$POND</small>' + short(st.pnd) + '</b><button ' + tg('go', 'profile') + ' aria-label="+">+</button></div></div>';
    var seg = '<div class="stab"><button class="' + (isFeed ? '' : 'on') + '" ' + tg('shoptab', 'fish') + '>' + SH.fishT + esc(t('fish')) + '</button><button class="' + (isFeed ? 'on' : '') + '" ' + tg('shoptab', 'feed') + '>' + SH.wheat + esc(t('feedshop')) + '</button></div>';
    var list = !isFeed ? FISH.map(function (f) {
      var lim = (CFG.fishMax && CFG.fishMax[f.id] !== undefined) ? CFG.fishMax[f.id] : CFG.perType, have = owned(f.id), full = have >= lim;
      return '<div class="sc"><div class="tl"><img alt="" src="' + f.h + '"></div><div class="sm"><h3>' + esc(fname(f)) + '</h3>' +
        '<span class="pl2">' + esc(t('own2', { a: Math.min(have, lim), b: lim })) + '</span><div class="sv">' + usd(f.p) + '</div></div>' +
        '<div class="sr"><div class="pr2"><img alt="" src="ui-i_gold.png">' + num(f.p) + '</div><button class="bz" ' + (full ? 'disabled ' : '') + tg('buy', f.id) + '>' + (full ? esc(t('maxed')) : SH.cart + esc(t('buy'))) + '</button></div></div>';
    }).join('') : FEEDS.map(function (f) {
      var q = G.q['f_' + f.id] || 1;
      var bought = todayN(st.bought, f.id), left = f.buyMax - bought;
      var ad = '';
      if (f.ads) { // "Watch ad" sits right under Buy: 1 ad = 1 free feed (the admin can change the daily limit)
        var views = todayN(st.ads, f.id), prog = st.day === today() ? (st.adp[f.id] || 0) : 0;
        ad = '<button class="wb" ' + (views >= f.adMax ? 'disabled ' : '') + tg('adwatch', f.id) + '>▶ ' + esc(t('watch')) + '</button><span class="wi">' + esc(t('adinfo', { a: prog, b: f.ads, c: views, d: f.adMax })) + '</span>';
      }
      return '<div class="sc"><div class="tl bg">' + bag(f.id) + '</div><div class="sm"><h3>' + esc(t('fd_' + f.id)) + '</h3>' +
        '<span class="pl2 b">' + feedFor(f.id) + '</span><span class="pl2 s">×' + stock(f.id) + '</span>' +
        '<div class="qt"><button ' + tg('qty', f.id, ' data-d="-1"') + '>−</button><span>×' + q + '</span><button ' + tg('qty', f.id, ' data-d="1"') + '>+</button></div></div>' +
        '<div class="sr"><div class="pr2"><img alt="" src="ui-i_gold.png">' + num(f.p * q) + '</div><button class="bz" ' + (left < q ? 'disabled ' : '') + tg('buyfeed', f.id) + '>' + SH.cart + esc(t('buy')) + '</button>' + ad + '</div>' +
        '<div class="sx">' + esc(t('boughtd', { a: bought, b: f.buyMax })) + (f.ads ? '' : ' · ' + esc(t('noads'))) + '</div></div>';
    }).join('');
    return '<div class="pg sh">' + topH + cur + seg + '<div class="lst">' + list + '</div></div>';
  }

  // the window of one pond: its fish (happy / unhappy), the food they need, feed or collect
  function sheetHTML() {
    var id = G.sel, f = by(id), k = pondState(id), p = pondOf(id), n = inPond(id);
    var m = (CFG.feedOf || {})[id], feed = feedBy(m), c = (CFG.ponds || {})[id] || { rw: 0, h: 0 };
    var happy = k === 'work' || k === 'ready';
    var fishes = '';
    for (var j = 0; j < n; j++) fishes += '<div class="pf1" style="background:' + f.bg + '"><img alt="" src="' + f.h + '"><i>' + (happy ? '😊' : '😟') + '</i></div>';
    var head = '<h3>' + esc(fname(f)) + '</h3><div class="note">' + esc(t('pond_rate', { a: c.rw, h: c.h })) + '</div>' +
      rented(id).map(function (r) { var left = r.x - now(); return '<div class="note">⏳ ' + esc(left > 86400000 ? t('rent_days', { n: Math.ceil(left / 86400000) }) : t('rent_hours', { n: Math.ceil(left / 3600000) })) + '</div>'; }).join('');
    var close = '<button class="bt sm c" style="width:100%;margin-top:8px" data-a="shut">' + esc(t('close')) + '</button>';
    if (k === 'empty' && !limitOf(id)) return head + '<p>🔒 ' + esc(t('pond_closed')) + '</p>' + close;
    if (k === 'empty') return head + '<p>' + esc(t('pond_nofish')) + '</p><button class="bt y" ' + tg('tofish') + '>' + esc(t('buyfish')) + '</button>' + close;
    var body = '<div class="pfs1">' + fishes + '</div><div class="pst">' + (happy ? '😊 ' + esc(t('happy_y')) : '😟 ' + esc(t('happy_n'))) + '</div>';
    if (k === 'ready') return head + body + '<button class="bt y" ' + tg('collect', id) + '>▶ ' + esc(t('collect')) + ' +' + pnum(p.rw) + ' $POND</button>' + close;
    if (k === 'work') {
      var more = n - (p.n || 0), extra = '';
      if (more > 0) {
        extra = '<div class="need"><span class="cbag">' + bag(m) + '</span><div><b>' + esc(t('fd_' + m)) + '</b><small>' + esc(t('pond_more', { n: more, h: stock(m) })) + '</small></div></div>' +
          (stock(m) >= more ? '<button class="bt y" ' + tg('feedpond', id) + '>🌾 ' + esc(t('feed')) + ' (' + more + ') → +' + pnum(p.rw + c.rw * more) + ' $POND</button>'
            : '<button class="bt y" data-a="toshop">' + esc(t('getfeed')) + '</button>');
      }
      return head + body + '<p class="pst">⏳ <span data-pt="' + p.until + '">' + hms(p.until - now()) + '</span> · +' + pnum(p.rw) + ' $POND</p>' + extra + close;
    }
    var have = stock(m), enough = have >= n;
    return head + body + '<div class="need"><span class="cbag">' + bag(m) + '</span><div><b>' + esc(t('fd_' + m)) + '</b><small>' + esc(t('pond_need', { n: n, h: have })) + '</small></div></div>' +
      (enough ? '<button class="bt y" ' + tg('feedpond', id) + '>🌾 ' + esc(t('feed')) + ' (' + n + ') → +' + pnum(c.rw * n) + ' $POND</button>'
        : '<button class="bt y" data-a="toshop">' + esc(t('getfeed')) + '</button>') + close;
  }
  function refreshSheet() {
    var m = $('#psheet'); if (!m) return;
    var h = sheetHTML();
    if (m._h !== h) { m._h = h; m.firstChild.innerHTML = h; }
  }

  // ================= TASKS PAGE =================
  // Create Task button on top, then 4 categories: Daily / Exclusive / Partner / Earn.
  var CAT_ICON = { daily: '📅', exclusive: '💎', partner: '🤝', earn: '💰' };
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
  // the last task lists are kept on the phone, so the page opens at once and is refreshed in the background
  var tkKey = function () { return 'pm_tk_' + ((TG && TG.initDataUnsafe && TG.initDataUnsafe.user && TG.initDataUnsafe.user.id) || 0); };
  var readTasks = function () { try { return JSON.parse(localStorage.getItem(tkKey()) || '{}') || {}; } catch (e) { return {}; } };
  function saveTasks(cat, c) {
    try { var all = readTasks(); all[cat] = { items: c.items, pages: c.pages, left: c.left }; localStorage.setItem(tkKey(), JSON.stringify(all)); } catch (e) { /* storage full or blocked */ }
  }
  function preloadTasks() {
    var all = readTasks();
    CATS.forEach(function (cat) {
      if (!G.tl[cat] && all[cat] && Array.isArray(all[cat].items)) G.tl[cat] = { items: all[cat].items, left: all[cat].left, pages: all[cat].pages || 1, page: 0, at: 0 };
      loadTasks(cat);
    });
    loadMicro();
  }
  async function loadTasks(cat) {
    cat = cat || G.tcat;
    var c = G.tl[cat] = G.tl[cat] || {};
    if (c.loading) return;
    c.loading = true;
    try {
      var r = await Api.post('/api/tasks', { cat: cat, page: c.page || 0 }, { timeout: 9000, retries: 2 });
      c.items = r.tasks || [];
      c.left = r.left;
      c.page = r.page || 0;
      c.pages = r.pages || 1;
      c.err = false;
      if (!c.page) saveTasks(cat, c);
    } catch (e) {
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

  // ---------- new Tasks page look ----------
  var SVG_TG = '<svg viewBox="0 0 64 64"><defs><linearGradient id="tgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc3ff"/><stop offset="1" stop-color="#1b86e0"/></linearGradient></defs><circle cx="32" cy="32" r="30" fill="url(#tgg)" stroke="#fff" stroke-width="3"/><path d="M15 31.5l30-11.7c1.4-.5 2.6.3 2.1 2.4l-5.1 24c-.4 1.7-1.4 2.1-2.8 1.3l-7.7-5.7-3.7 3.6c-.4.4-.8.8-1.6.8l.6-7.9 14.3-12.9c.6-.6-.1-.9-1-.3l-17.7 11.1-7.6-2.4c-1.6-.5-1.7-1.6.3-2.4z" fill="#fff"/></svg>';
  var SVG_SHARE = '<svg viewBox="0 0 64 64"><defs><linearGradient id="shg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc3ff"/><stop offset="1" stop-color="#1b86e0"/></linearGradient></defs><circle cx="32" cy="32" r="30" fill="url(#shg)" stroke="#fff" stroke-width="3"/><g stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="M24 33l16-9M24 31l16 9"/></g><g fill="#fff"><circle cx="21" cy="32" r="6"/><circle cx="43" cy="22" r="6"/><circle cx="43" cy="42" r="6"/></g></svg>';
  var SVG_CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
  var SVG_CHECK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#566472"/><path d="M6.6 12.4l3.7 3.6 7.1-7.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // icon of each built-in daily task (the 5 bonus tasks you can set up in the admin bot)
  var BI_ICON = {
    news: '<div class="tic">' + SVG_TG + '</div>',
    feed: '<div class="tic"><img alt="" src="ui-i_fish.png"></div>',
    three: '<div class="tic e">🎣</div>',
    inv1: '<div class="tic e">🎁</div>',
    inv3: '<div class="tic">' + SVG_SHARE + '</div>'
  };
  function newsLink() {
    var k = (CFG.tasks || []).filter(function (x) { return x.id === 'news'; })[0];
    return (k && k.link) || CFG0.NEWS || (CFG0.LINKS && CFG0.LINKS.official) || ('https://t.me/' + CFG0.BOT);
  }
  var bGo = function (a, id) { return '<button class="gb" ' + tg(a, id) + '>' + esc(t('go')) + SVG_CHEV + '</button>'; };
  var bClaim = function (a, id) { return '<button class="gb y" ' + tg(a, id) + '>' + esc(t('claim')) + '</button>'; };
  var bDone = function () { return '<button class="gb dn" disabled>' + SVG_CHECK + esc(t('done')) + '</button>'; };
  var bWait = function (a, id, until) { return '<button class="gb c wt" data-until="' + until + '" ' + tg(a, id) + '>' + esc(t('tk_wait', { n: Math.max(1, Math.ceil((until - Date.now()) / 1000)) })) + '</button>'; };
  function trow(icon, title, sub, btn) {
    return '<div class="tr">' + icon + '<div class="ttx"><b>' + title + '</b>' + sub + '</div>' + btn + '</div>';
  }
  var rewardPill = function (n) { return '<span class="rw"><img alt="" src="ui-i_gold.png">' + esc(t('rew', { n: num(n) })) + '</span>'; };

  var POST_ICON = { react: '👍', view: '👀', comment: '💬', share: '↗️', vote: '🗳', boost: '🚀' };
  // a task made in the admin bot (Tasks) or bought by a player
  function taskRow(x, cat) {
    var p = G.tpend[x.id], btn;
    if (x.done) btn = bDone();
    else if (x.vt === 'api') btn = p ? '<button class="gb y" style="font-size:17px" ' + tg('tkgo', x.id) + '>' + esc(t('tk_check')) + '</button>' : bGo('tkgo', x.id).replace(esc(t('go')), esc(t('tk_join')));
    else if (!p) btn = x.vt === 'post' ? bGo('tkgo', x.id).replace(esc(t('go')), esc(t('pt_' + x.act))) : bGo('tkgo', x.id);
    else {
      var until = p.at + p.wait * 1000;
      btn = until - Date.now() > 0 ? bWait('tkgo', x.id, until) : bClaim('tkgo', x.id);
    }
    // logo picked by the admin (Telegram photo or image link); without one the old icon is shown
    var icon = x.logo ? '<div class="tic lg2"><img alt="" loading="lazy" referrerpolicy="no-referrer" src="' + esc(x.logo.charAt(0) === '/' ? String(CFG0.API_BASE || '').replace(/\/+$/, '') + x.logo : x.logo) + '"></div>' :
      x.vt === 'api' ? '<div class="tic">' + SVG_TG + '</div>' : '<div class="tic e">' + (x.vt === 'post' ? POST_ICON[x.act] || '📣' : CAT_ICON[cat] || '⭐') + '</div>';
    return trow(icon, esc(x.title) + (x.mine ? '<span class="tag">' + esc(t('tk_mine')) + '</span>' : ''), rewardPill(x.reward) + (x.daily && cat !== 'daily' ? ' <span style="color:#5a7aa5;font-size:14px">↻</span>' : ''), btn);
  }
  function taskList(cat) {
    var c = G.tl[cat];
    if (!c || !c.items) {
      if (c && c.err && !c.loading) return '<div class="tmsg">' + esc(I18N.msg('No connection to server')) + '<br><button class="bt sm y" ' + tg('tcatset', cat) + '>↻</button></div>';
      return '<div class="tmsg">' + esc(t('tk_load')) + '</div>';
    }
    if (!c.items.length) return cat === 'daily' ? '' : '<div class="tmsg">' + esc(t('tk_none')) + '</div>';
    return c.items.map(function (x) { return taskRow(x, cat); }).join('') + pgBar('tpage', '', c.page || 0, c.pages || 1);
  }

  // the 7-day login bonus (rewards come from the admin bot)
  function loginCard() {
    var R = CFG.daily, ok = st.lastDay === today(), dn = ok ? st.streak : loginDay() - 1;
    return '<div class="tlg"><div class="tl1"><div class="tic e">📅</div><div class="ttx"><b>' + esc(t('dlogin')) + '</b><small>' + esc(ok ? t('claimed') : t('claimnow')) + '</small></div>' + (ok ? bDone() : bClaim('daily')) + '</div>' +
      '<div class="tdays">' + R.map(function (r, i) { return '<div class="td ' + (i < dn ? 'on' : i === 6 ? 'l' : '') + '">' + esc(t('day', { n: i + 1 })) + '<b>' + (i < dn ? '✓' : r) + '</b></div>'; }).join('') + '</div></div>';
  }
  // the 5 built-in daily tasks: not finished first, finished last (rewards / on-off come from the admin bot)
  function builtinTasks() {
    var list = (CFG.tasks || []).filter(function (k) { return !st.done[k.id]; }).concat((CFG.tasks || []).filter(function (k) { return st.done[k.id]; }));
    return list.map(function (k) {
      var btn, p = G.tpend[k.id];
      if (st.done[k.id]) btn = bDone();
      else if (k.id === 'news') btn = !p ? bGo('task', k.id) : (p.at + p.wait * 1000 - Date.now() > 0 ? bWait('task', k.id, p.at + p.wait * 1000) : bClaim('task', k.id));
      else btn = taskReady(k.id) ? bClaim('task', k.id) : bGo('task', k.id);
      return trow(BI_ICON[k.id] || '<div class="tic e">⭐</div>', esc(t('t_' + k.id)), rewardPill(k.reward), btn);
    }).join('');
  }

  // Daily tab: 7-day login bonus + reward-ad tasks (the old built-in tasks were removed; invite rewards live on the Friends page)
  var AD_ORDER = ['adsgram', 'giga', 'gigalink'] /* no Adexium here: Adexium bans rewarded views, it only plays as a popup without reward */, AD_ICON = { adsgram: '🎬', giga: '📺', adexium: '📡', gigalink: '🔗' };
  var SL_WAIT_MS = 15000; // smart link: the player must stay away this long before the reward can be claimed
  var CFG0W = function () { return window.PM_CONFIG || {}; };
  function adTaskRows() {
    var T = CFG.adTasks || {};
    return AD_ORDER.filter(function (k) { return T[k] && (k !== 'gigalink' || CFG0W().GIGA_LINK); }).map(function (k) {
      var c = T[k], n = todayN(st.adk || {}, k), full = n >= c.max;
      if (k === 'gigalink') {
        var sl = G.sl, btn = full ? bDone() : !sl ? '<button class="gb" ' + tg('adtlink', k) + '>▶ ' + esc(t('adt_open')) + '</button>'
          : sl.until - Date.now() > 0 ? bWait('adtlink', k, sl.until) : bClaim('adtlink', k);
        return trow('<div class="tic e">' + AD_ICON[k] + '</div>', esc(t('adt_' + k)),
          rewardPill(c.reward) + ' <span style="color:#5a7aa5;font:800 14px Nunito,sans-serif">' + esc(t('adt_left', { a: n, b: c.max })) + '</span>', btn);
      }
      return trow('<div class="tic e">' + AD_ICON[k] + '</div>', esc(t('adt_' + k)),
        rewardPill(c.reward) + ' <span style="color:#5a7aa5;font:800 14px Nunito,sans-serif">' + esc(t('adt_left', { a: n, b: c.max })) + '</span>',
        full ? bDone() : '<button class="gb" ' + tg('adtwatch', k) + '>▶ ' + esc(t('watch')) + '</button>');
    }).join('');
  }
  // Special Adsgram task (<adsgram-task>, block id task-xxx in site-config.js ADSGRAM_TASK_BLOCK)
  function specialAdRow() {
    var blk = CFG0W().ADSGRAM_TASK_BLOCK, c = (CFG.adTasks || {}).adtask;
    if (!blk || !c) return '';
    var n = todayN(st.adk || {}, 'adtask'), full = n >= c.max;
    return '<div class="adsp"><div class="adsp-h"><div class="tic e">🎯</div><div class="adsp-t"><b>' + esc(t('adt_adtask')) + '</b>' +
      '<span>' + rewardPill(c.reward) + ' <em>' + esc(t('adt_left', { a: n, b: c.max })) + '</em></span></div></div>' +
      (full ? '<div class="adsp-done">✓ ' + esc(t('adt_sp_done')) + '</div>'
        : '<adsgram-task data-block-id="' + esc(String(blk)) + '" class="adk"><span slot="reward" class="adk-r">+' + c.reward + ' 🪙</span>' +
          '<button slot="button" class="adk-b" data-a="adtsp">' + esc(t('adt_sp_go')) + '</button><button slot="claim" class="adk-b adk-cl">🎁 ' + esc(t('claim')) + '</button><span slot="done" class="adk-d">✓</span></adsgram-task>') + '</div>';
  }
  // order: login bonus, Adsgram sponsor task, Adsgram reward ad, Giga Pub, Adexium, Giga Pub smart link, then the other daily tasks
  function dailyV() { return loginCard() + specialAdRow() + adTaskRows() + sponsorLinkRow() + taskList('daily'); }
  // Monetag short link (go.html). No reward on purpose: Monetag suspends accounts that pay users for clicks.
  function sponsorLinkRow() {
    return trow('<div class="tic e">🔗</div>', esc(t('slk_t')), '<span style="color:#5a7aa5;font:800 14px Nunito,sans-serif">' + esc(t('slk_s')) + '</span>',
      '<button class="gb" ' + tg('slink') + '>▶ ' + esc(t('adt_open')) + '</button>');
  }

  // Daily invite missions: 1 friend today = 50 coins, 3 friends today = 200 coins (they start again every day)
  function inviteTasks() {
    var list = (CFG.tasks || []).filter(function (k) { return k.id === 'inv1' || k.id === 'inv3'; });
    list = list.filter(function (k) { return !st.done[k.id]; }).concat(list.filter(function (k) { return st.done[k.id]; }));
    if (!list.length) return '';
    return '<div class="box">' + list.map(function (k) {
      var btn = st.done[k.id] ? bDone() : taskReady(k.id) ? bClaim('task', k.id) : bGo('share');
      return trow(BI_ICON[k.id], esc(t('t_' + k.id)), rewardPill(k.reward), btn);
    }).join('') + '</div>';
  }

  var FISH_FEED = { clown: 'normal', tang: 'silver', turtle: 'platinum', koi: 'diamond', puffer: 'crystal', angel: 'legend' };

function partnerV() { return taskList('partner'); }

  function tgCard() {
    var w = window.Telegram && Telegram.WebApp, lu = w && w.initDataUnsafe && w.initDataUnsafe.user;
    var isR = String((lu && lu.language_code) || '').indexOf('ru') === 0;
    var c = CFG.tk && CFG.tk.tgrass, h = '';
    if (c) {
      var g = G.tgr || {};
      h += '<div class="tcard"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><b style="font:400 22px var(--hf)">⭐ ' + esc(t('part_t')) + '</b><div class="note" style="margin:2px 0 8px">' + esc(t('part_sub', { a: c.min, b: c.max }).replace(c.min + '–' + c.max, c.min)) + '</div></div>' + (g.limit ? '<span class="tag">' + esc(t('part_used', { u: g.used, l: g.limit })) + '</span>' : '') + '</div>';
      if (!isR) {
      } else if (g.offers && g.offers.length) {
        h += g.offers.map(function (o, i) { return '<div class="ofr"><span>' + (o.type === 'channel' ? '📣 ' : '🤖 ') + esc(o.title || o.link.replace(/^https?:\/\//, '')) + '</span><button class="bt sm c" ' + tg('tgopen', i) + '>' + esc(t('part_open')) + '</button></div>'; }).join('') +
          '<button class="bt sm y" style="width:100%;margin-top:10px" ' + tg('tgcheck') + '>' + esc(t('tk_check')) + '</button>';
      } else h += '<button class="bt sm y" style="width:100%" ' + tg('tgshow') + '>' + esc(t('part_start')) + '</button>';
      if (!isR) h += '<div class="note" style="margin:10px 0 6px">' + esc(t('part_ru')) + '</div><button class="bt sm c" style="width:100%" ' + tg('tgru') + '>' + esc(t('part_ruBtn')) + '</button>';
      h += '</div>';
    }
    return h;
  }

  function trfCard() {
    var c = CFG.tk && CFG.tk.traffy;
    if (!c) return '';
    var g = G.trf || {};
    var h = '<div class="tcard"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><b style="font:400 22px var(--hf)">🦋 ' + esc(t('trf_t')) + '</b><div class="note" style="margin:2px 0 8px">' + esc(t('trf_sub', { a: c.reward })) + '</div></div>' + (g.limit ? '<span class="tag">' + esc(t('part_used', { u: g.used, l: g.limit })) + '</span>' : '') + '</div>';
    if (g.offers && g.offers.length) {
      h += g.offers.map(function (o, i) { return '<div class="ofr"><span>📣 ' + esc(o.title || o.link.replace(/^https?:\/\//, '')) + '</span><button class="bt sm c" ' + tg('trfopen', i) + '>' + esc(o.btn || t('part_open')) + '</button></div>'; }).join('') +
        '<button class="bt sm y" style="width:100%;margin-top:10px" ' + tg('trfcheck') + '>' + esc(t('tk_check')) + '</button>';
    } else h += '<button class="bt sm y" style="width:100%" ' + tg('trfshow') + '>' + esc(t('part_start')) + '</button>';
    return h + '</div>';
  }

  function earnV() {
    var card = microCards() + trfCard() + tgCard(), c = G.tl.earn;
    var empty = card && c && c.items && !c.items.length; // the sponsor card is there: no "No tasks here yet" under it
    return '<div class="note">' + esc(t('earn_sub')) + '</div>' + card + (empty ? '' : taskList('earn'));
  }

  // how many tasks are still open in one tab (null = not loaded yet)
  function leftIn(cat) {
    var c = G.tl[cat];
    if (!c || !c.items) return null;
    var n = typeof c.left === 'number' ? c.left : c.items.filter(function (x) { return !x.done; }).length;
    if (cat === 'daily') {
      if (st.lastDay !== today()) n += 1;
      var T = CFG.adTasks || {};
      AD_ORDER.forEach(function (k) { if (T[k] && (k !== 'gigalink' || CFG0W().GIGA_LINK) && todayN(st.adk || {}, k) < T[k].max) n += 1; });
    }
    if (cat === 'earn') {
      n += (G.mc || []).filter(function (x) { return x.s !== 'wait'; }).length;
      n += ((G.trf && G.trf.offers) || []).length + ((G.tgr && G.tgr.offers) || []).length;
    }
    return n;
  }

  // ----- micro tasks (sign up + screenshot) -----
  async function loadMicro() {
    try {
      var r = await Api.post('/api/micro', {}, { timeout: 9000, retries: 1 });
      G.mc = r.micro || [];
    } catch (e) { return; }
    if (G.tab === 'task' && !G.tsub) draw(true);
  }
  var mcReward = function (r) { return r.t === 'pond' ? '<span class="mcr"><img alt="" src="ui-i_pond.png">+' + num(r.a) + ' $POND</span>' : '<span class="mcr"><img alt="" src="ui-i_gold.png">+' + num(r.a) + ' ' + esc(t('gold')) + '</span>'; };
  function microCards() {
    return (G.mc || []).map(function (x) {
      return '<div class="mcc"><div class="mct"><b>' + esc(x.title) + '</b>' + mcReward(x.r) + (x.s === 'no' ? '<small class="bad">❌ ' + esc(t('mc_no')) + '</small>' : '') + '</div>' +
        (x.s === 'wait' ? '<span class="mcw">⏳ ' + esc(t('mc_wait')) + '</span>' : x.tries > 0 ? '<button class="bt sm y" ' + tg('mcopen', x.id) + '>' + esc(t('mc_do')) + '</button>' : '<span class="mcw">✖</span>') + '</div>';
    }).join('');
  }
  // the window where the player opens the link and sends the screenshot
  var pf = null;
  function proofSheet(o) {
    G.shut();
    pf = { o: o, img: '' };
    var d = document.createElement('div');
    d.className = 'modal'; d.setAttribute('data-a', 'shut');
    d.innerHTML = '<div class="sheet" data-a="keep" style="overflow-y:auto"><h3>' + esc(o.title) + '</h3>' + o.reward +
      '<div class="mch">' + esc(o.how || '') + '</div>' +
      '<button class="bt" style="width:100%" ' + tg('mclink') + '>1️⃣ ' + esc(t('mc_open')) + '</button>' +
      '<label class="bt c mcf">2️⃣ ' + esc(t('mc_pick')) + '<input type="file" accept="image/*" id="mcfile"></label>' +
      '<img id="mcprev" alt="" hidden>' +
      '<button class="bt y" style="width:100%" id="mcsend" disabled ' + tg('mcsend') + '>3️⃣ ' + esc(t('mc_send')) + '</button>' +
      '<div class="note">' + esc(t('mc_note')) + '</div>' +
      '<button class="bt sm c" style="width:100%;margin-top:8px" data-a="shut">' + esc(t('close')) + '</button></div>';
    $('#app').append(d);
    $('#mcfile').addEventListener('change', function () {
      var file = this.files && this.files[0], me = pf;
      if (!file) return;
      shrink(file).then(function (url) {
        if (pf !== me || !$('#mcprev')) return;
        pf.img = url; $('#mcprev').src = url; $('#mcprev').hidden = false; $('#mcsend').disabled = false;
      }, function () { G.toast(t('mc_bad')); });
    });
  }
  // make the screenshot small (under ~300 KB) on the phone before it is sent
  function shrink(file) {
    return new Promise(function (res, rej) {
      var rd = new FileReader();
      rd.onerror = rej;
      rd.onload = function () {
        var im = new Image();
        im.onerror = rej;
        im.onload = function () {
          var max = 1400, q = 0.75, out = '';
          for (var k = 0; k < 5; k++) {
            var s = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(im.width * s)); c.height = Math.max(1, Math.round(im.height * s));
            var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
            out = c.toDataURL('image/jpeg', q);
            if (out.length < 420000) return res(out);
            max = Math.round(max * 0.8); q -= 0.07;
          }
          rej(new Error('big'));
        };
        im.src = rd.result;
      };
      rd.readAsDataURL(file);
    });
  }

  // ----- first visit: a short tour of the game (can be skipped) -----
  var TOUR = [
    { tab: 'pond', k: 'tr_1' },
    { tab: 'fish', shop: 'fish', sel: '#bar [data-id=fish]', k: 'tr_2' },
    { tab: 'fish', shop: 'feed', sel: '#bar [data-id=fish]', k: 'tr_3' },
    { tab: 'pond', sel: '.pc', k: 'tr_4' },
    { tab: 'pond', sel: '.farm .evb', k: 'tr_5' },
    { tab: 'task', sel: '.tkt', k: 'tr_6' },
    { tab: 'pond', sel: '#bar [data-id=friends]', k: 'tr_7' }
  ];
  var tour = null;
  var tourKey = function () { return 'pm_tour_' + ((ME && ME.id) || 0); };
  function tourStart() {
    var seen = '';
    try { seen = localStorage.getItem(tourKey()); } catch (e) { /* blocked storage */ }
    if (seen || !ME || !ME.joined || now() - Number(ME.joined) > 36 * 3600000) return;
    tour = { i: 0, el: document.createElement('div') };
    tour.el.className = 'tour';
    $('#app').append(tour.el);
    tourShow();
  }
  function tourEnd() {
    if (!tour) return;
    try { localStorage.setItem(tourKey(), '1'); } catch (e) { /* ignore */ }
    tour.el.remove(); tour = null;
    G.tab = 'pond'; G.tsub = ''; drawBar(); draw(true); $('#view').scrollTop = 0;
  }
  function tourShow() {
    var s = TOUR[tour.i];
    G.shut();
    G.tab = s.tab; G.tsub = ''; if (s.shop) G.shop = s.shop;
    drawBar(); draw(true); $('#view').scrollTop = 0;
    var target = s.sel && $(s.sel), app = $('#app').getBoundingClientRect(), ring = '', top = false;
    if (target) {
      var r = target.getBoundingClientRect();
      ring = '<div class="trg" style="left:' + (r.left - app.left - 4) + 'px;top:' + (r.top - app.top - 4) + 'px;width:' + (r.width + 8) + 'px;height:' + (r.height + 8) + 'px"></div>';
      top = r.top - app.top > app.height * 0.55; // the card goes to the other half of the screen
    }
    var last = tour.i === TOUR.length - 1;
    tour.el.innerHTML = ring + '<div class="trc ' + (target ? (top ? 'up' : 'down') : 'mid') + '"><b>' + esc(t(s.k + 'h')) + '</b><p>' + esc(t(s.k)) + '</p><small>' + (tour.i + 1) + ' / ' + TOUR.length + '</small>' +
      '<div><button class="bt sm c" ' + tg('trskip') + '>' + esc(t('tr_skip')) + '</button><button class="bt sm y" ' + tg('trnext') + '>' + esc(t(last ? 'tr_done' : 'tr_next')) + '</button></div></div>';
  }

  function tkHead() {
    return '<div class="tkh"><div class="ttree">🌳</div><div class="tfish"><img alt="" src="' + S.ch + '"><i class="tspl"></i></div>' +
      '<div class="tsign"><em>👑</em><div class="tpl"><h1><span>Pond</span><span class="y">Master</span></h1></div><div class="trib">' + esc(t('dsub')) + '</div></div><div class="thouse">🏡</div></div>';
  }

  // The Aviso widget is made once and moved back into the page after every redraw
  var avi = { box: null, busy: false };
  function loadScript(src) {
    return new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(); };
      document.head.appendChild(s);
    });
  }
  async function mountAviso() {
    var slot = $('#avislot');
    if (!slot) return;
    if (avi.box) { slot.textContent = ''; slot.appendChild(avi.box); return; }
    if (avi.busy) return;
    avi.busy = true;
    try {
      var r = await Api.post('/api/aviso', {});
      if (!window.YouTubeWidget) await loadScript('https://aviso.bz/widget/widget.js');
      slot = $('#avislot');
      if (slot) {
        var box = document.createElement('div'); box.id = 'aviso-widget';
        slot.textContent = ''; slot.appendChild(box);
        var lang = String((window.Telegram && Telegram.WebApp && Telegram.WebApp.initDataUnsafe && Telegram.WebApp.initDataUnsafe.user || {}).language_code || '');
        new window.YouTubeWidget('aviso-widget', {
          apiEndpoint: 'https://aviso.bz/api/v1', apiKey: r.aviso.key, userHash: r.aviso.hash, userId: r.aviso.id, userSig: r.aviso.sig,
          theme: 'light', lang: lang.indexOf('ru') === 0 ? 'ru' : 'en',
          onTaskComplete: function () { setTimeout(aviRefresh, 4000); } // the reward comes from Aviso's server to ours
        });
        avi.box = box;
      }
    } catch (e) {
      slot = $('#avislot');
      if (slot) slot.innerHTML = '<div class="note" style="margin:0;text-align:center">' + esc(I18N.msg('No connection to server')) + '</div>';
    }
    avi.busy = false;
  }
  async function aviRefresh() {
    try { setState(await Api.post('/api/aviso', {})); G.toast('✅ YouTube'); } catch (e) { /* the gold is there at the next open */ }
  }

  // ----- Earn section (YouTube tasks and more): "coming soon" until the task network approves the app -----
  function earnSoonV() {
    if (CFG.aviso) { // the server has the Aviso keys: show the YouTube tasks
      setTimeout(mountAviso, 0);
      return '<div class="pg cr">' + hd(t('ern_t'), t('ern_sub')) + '<div class="bd"><button class="bt sm c" style="margin-bottom:10px" ' + tg('tkback') + '>← ' + esc(t('cr_back')) + '</button>' +
        '<div class="cbox" id="avislot"><div class="note" style="margin:0;text-align:center">' + esc(t('tk_load')) + '</div></div></div></div>';
    }
    var cards = [['▶️', 'ern_v'], ['👍', 'ern_l'], ['🔔', 'ern_s'], ['🎁', 'ern_o']].map(function (x) {
      return '<div class="ecd"><i>' + x[0] + '</i><b>' + esc(t(x[1])) + '</b><u>' + esc(t('ern_soon')) + '</u></div>';
    }).join('');
    return '<div class="pg cr">' + hd(t('ern_t'), t('ern_sub')) + '<div class="bd"><button class="bt sm c" style="margin-bottom:10px" ' + tg('tkback') + '>← ' + esc(t('cr_back')) + '</button>' +
      '<div class="ecds">' + cards + '</div><div class="cbox" style="text-align:center"><div class="note" style="margin:0">' + esc(t('ern_m')) + '</div></div></div></div>';
  }

  function taskV() {
    if (G.tsub === 'create') return createV();
    if (G.tsub === 'earn') return earnSoonV();
    var body = G.tcat === 'daily' ? dailyV() : G.tcat === 'partner' ? partnerV() : G.tcat === 'earn' ? earnV() : taskList('exclusive');
    return '<div class="pg tkp">' + tkHead() + '<div class="tkb">' +
      '<div class="tkt">' + CATS.map(function (c) { var n = leftIn(c);
        return '<button class="tt' + (c === 'earn' ? ' hot' : '') + (c === G.tcat ? ' on' : '') + '" ' + tg('tcatset', c) + '>' + (c === 'earn' ? '<em>🔥</em>' : '') + '<i>' + CAT_ICON[c] + '</i><span>' + esc(t(CAT_KEY[c])) + '</span>' +
          (n === null ? '' : '<u>' + esc(t('left_n', { n: n })) + '</u>') + '</button>'; }).join('') +
      '<button class="tt add" ' + tg('tkopen') + '><i>+</i><span>' + esc(t('addtask')) + '</span></button></div>' +
      '<button class="ebar" ' + tg('ernopen') + '><i>▶️</i><span><b>' + esc(t('ern_t')) + '</b><small>' + esc(t('ern_sub')) + '</small></span><u>' + esc(t('ern_soon')) + '</u></button>' +
      '<div class="tkl">' + body + '<div class="tfoot"><span class="lt">🪷</span><i class="lp l1"></i><i class="lp l2"></i><i class="fe"></i></div></div></div></div>';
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
    function box(n, title, body) { return '<div class="cbox"><div class="chd"><i>' + n + '</i><b>' + esc(title) + '</b></div>' + body + '</div>'; }
    function type(v, icon, label) { return '<button class="cty' + (c.vt === v ? ' on' : '') + '" ' + tg('tkvt', v) + '><i>' + icon + '</i><span>' + esc(label) + '</span></button>'; }
    var packs = '<div class="cpks">' + tk.packs.map(function (p, i) {
      var base = tk.packs[0].ton / tk.packs[0].count, per = p.ton / p.count, save = Math.round((1 - per / base) * 100);
      var tag = i === tk.packs.length - 1 ? '<em class="g">' + esc(t('cr_best')) + '</em>' : save > 0 ? '<em>' + esc(t('cr_save', { n: save })) + '</em>' : '';
      return '<button class="cpk' + (c.pkg === p.count ? ' on' : '') + '" ' + tg('tkpack', p.count) + '>' + tag + '<span>' + esc(t('cr_users', { n: num(p.count) })) + '</span><b>' + esc(t('cr_ton', { n: p.ton })) + '</b><small>' + esc(t('cr_per', { n: Number(per.toFixed(5)) })) + '</small></button>';
    }).join('') + '</div>';
    return box(1, t('cr_name'), '<input id="ctt" class="inp" maxlength="60" value="' + esc(c.title) + '">') +
      box(2, t('cr_type'), '<div class="ctys">' + type('link', '🔗', t('cr_link')) + type('api', '📣', t('cr_chan')) + '</div>' +
        (c.vt === 'link'
          ? '<input id="ctu" class="inp" inputmode="url" autocapitalize="off" placeholder="' + esc(t('cr_url')) + '" value="' + esc(c.url) + '">'
          : '<input id="ctc" class="inp" autocapitalize="off" placeholder="' + esc(t('cr_chinp')) + '" value="' + esc(c.channel) + '"><div class="note" style="margin:8px 0 6px">' + esc(t('cr_bot')) + '</div><button class="bt sm' + (ok ? '' : ' c') + '" ' + tg('tkverify') + '>' + esc(ok ? t('cr_botok') : t('cr_verify')) + '</button>')) +
      box(3, t('cr_pack'), packs) +
      '<div class="cbox"><div class="how">' + esc(t('cr_how')) + '</div><div class="note" style="margin:6px 0 10px">' + esc(t('cr_each', { n: tk.reward })) + '</div>' +
      '<button class="bt y" style="width:100%" ' + tg('tkcreate') + '>' + esc(t('cr_go')) + '</button></div>';
  }
  function fmtLeft(end) {
    var s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }
  function copyRow(v, shown) { return '<div class="cp"><span>' + esc(shown || v) + '</span><button class="bt sm c" ' + tg('copyv', undefined, ' data-v="' + esc(v) + '"') + '>⧉</button></div>'; }
  function payV() {
    var o = G.order, ton = String(o.nano / 1e9);
    if (!o.end) o.end = Date.now() + (Number(o.left) || 0) * 1000; // 15-minute payment window: the end time on this phone
    return '<div class="cd"><div id="oexp" class="wdw" style="margin:0 0 10px">⏰ ' + esc(t('cr_left', { n: fmtLeft(o.end) })) + '</div><b style="font:400 22px var(--hf)">' + esc(o.title) + '</b><div class="note">' + esc(t('cr_users', { n: num(o.count) })) + '</div>' +
      '<span class="lab">' + esc(t('cr_pay')) + '</span>' + copyRow(ton, ton + ' Gram') +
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
    var pm = pgSlice('mine', m, 5);
    return '<b style="font:400 22px var(--hf)">' + esc(t('cr_my')) + '</b><div class="cd" style="margin-top:8px">' + (m.length ? pm.items.map(function (x) {
      var pc = x.max ? Math.min(100, Math.round(100 * x.done / x.max)) : 0;
      return '<div class="tk"><div class="ic">' + (x.vt === 'api' ? '📣' : '🔗') + '</div><div class="tx"><b>' + esc(x.title) + '</b><small>' + esc(t('cr_prog', { a: num(x.done), b: num(x.max) })) + (x.on ? '' : ' · ' + esc(t('cr_ended'))) + '</small><div class="prog"><i style="width:' + pc + '%"></i></div></div></div>';
    }).join('') + pgBar('pgset', 'mine:', pm.p, pm.pages) : '<div class="note" style="text-align:center;margin:0">' + esc(t('cr_none')) + '</div>') + '</div>';
  }
  // the "how to add a task" guide: closed until the player taps the 📖 button at the bottom corner
  function guideV() {
    var bot = '@' + (CFG0W().BOT || 'Pond_master_bot'), r = (CFG.tk || {}).reward || 15;
    var h = '<h3>📖 ' + esc(t('gd_title')) + '</h3>';
    for (var i = 1; i <= 7; i++) {
      h += '<div style="display:flex;gap:10px;margin-top:12px;text-align:left"><b style="flex:none;width:28px;height:28px;border-radius:50%;background:#1673d6;color:#fff;display:flex;align-items:center;justify-content:center;font:800 14px Nunito,sans-serif">' + i + '</b>' +
        '<div style="font:700 14px/1.45 Nunito,sans-serif;color:#1d3f66"><b style="display:block;font-weight:900">' + esc(t('gd_h' + i)) + '</b>' + esc(t('gd_b' + i, { bot: bot, r: r })) + '</div></div>';
    }
    return h + '<div class="cd warn" style="margin:12px 0 0;text-align:left">⚠️ ' + esc(t('gd_warn')) + '</div>';
  }
  function createV() {
    return '<div class="pg cr">' + hd(t('cr_title'), t('cr_sub')) + '<div class="bd"><button class="bt sm c" style="margin-bottom:10px" ' + tg('tkback') + '>← ' + esc(t('cr_back')) + '</button>' +
      (G.order ? payV() : formV()) + myV() + '</div><div class="gdfab"><button ' + tg('tkguide') + ' aria-label="' + esc(t('gd_title')) + '">📖</button></div></div>';
  }
  async function loadMine() {
    try {
      var r = await Api.post('/api/tkmine', {});
      var prev = G.order;
      G.mine = r;
      G.order = r.order && r.order.left > 0 ? r.order : null; // an order whose 15 minutes are over is not shown (the server cancels it)
      if (G.tab === 'task' && G.tsub === 'create') draw(true);
      if (prev && !G.order) payLook(prev.id); // the waiting order is gone: was it paid?
    } catch (e) { /* the form still works */ }
  }
  function tkDone(r) {
    G.order = null; G.tl = {}; G.cf.title = ''; G.cf.url = ''; G.cf.channel = ''; G.cf.bot = '';
    Snd.play('coin');
    draw(true); // the payment panel goes away at once
    payOk(r);
    loadMine();
  }
  // big animated "Payment received" window
  function payOk(r) {
    if (document.querySelector('.payok')) return;
    if (!document.getElementById('payok-css')) {
      var c = document.createElement('style'); c.id = 'payok-css';
      c.textContent = '.payok{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;background:#06210ecc;overflow:hidden;animation:pkf .25s ease-out}' +
        '.payok .box{position:relative;width:100%;max-width:360px;padding:28px 20px 20px;border-radius:32px;text-align:center;background:linear-gradient(#ffffff,#e9fbdc);border:5px solid #62c832;box-shadow:0 8px 0 #2f8a14,0 24px 50px #0008;animation:pkpop .55s cubic-bezier(.2,1.6,.4,1)}' +
        '.payok svg{width:132px;height:132px;display:block;margin:0 auto 8px;border-radius:50%;animation:pkbeat 1.6s .9s ease-in-out infinite}' +
        '.payok circle{fill:#35b51c;stroke:#c9f5b4;stroke-width:6}' +
        '.payok path{fill:none;stroke:#fff;stroke-width:11;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:90;stroke-dashoffset:90;animation:pkdraw .6s .35s ease-out forwards}' +
        '.payok h2{margin:8px 0 2px;font:400 34px/1.1 var(--hf);color:#1f8a0f}' +
        '.payok .s{font:900 19px Nunito,sans-serif;color:#14407a}' +
        '.payok .am{display:inline-block;margin:12px 0 4px;padding:5px 20px;border-radius:99px;background:#ffe27a;color:#7a4a00;font:400 26px var(--hf)}' +
        '.payok p{margin:6px 0 16px;font:800 15px/1.4 Nunito,sans-serif;color:#3a5a2a;word-break:break-word}' +
        '.payok .bt{width:100%;font-size:26px;padding:12px}' +
        '.payok i{position:absolute;top:-20px;width:10px;height:16px;border-radius:3px;animation:pkfall linear infinite}' +
        '@keyframes pkf{from{opacity:0}}@keyframes pkpop{from{transform:scale(.3);opacity:0}}@keyframes pkdraw{to{stroke-dashoffset:0}}' +
        '@keyframes pkbeat{50%{transform:scale(1.07)}}@keyframes pkfall{to{transform:translateY(110vh) rotate(540deg)}}';
      document.head.appendChild(c);
    }
    var col = ['#ffd62e', '#ff5d5d', '#59b8ff', '#7be04a', '#c77dff'], fall = '';
    for (var i = 0; i < 28; i++) fall += '<i style="left:' + (i * 37 % 100) + '%;background:' + col[i % 5] + ';animation-duration:' + (2 + (i % 5) * 0.4) + 's;animation-delay:' + (i % 9) * 0.18 + 's"></i>';
    var d = document.createElement('div');
    d.className = 'modal payok';
    var task = (r && r.task) || {};
    d.innerHTML = fall + '<div class="box"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><path d="M28 52l15 15 30-32"/></svg>' +
      '<h2>' + esc(t('ok_t')) + '</h2><div class="s">' + esc(t('ok_s')) + '</div>' +
      (r && r.ton ? '<div class="am">' + esc(String(r.ton)) + ' Gram</div>' : '') +
      '<p>' + esc(t('ok_m', { title: task.title || '', n: num(task.max || 0) })) + '</p><button class="bt">' + esc(t('ok_b')) + '</button></div>';
    d.querySelector('button').onclick = function () { d.remove(); };
    document.body.appendChild(d);
  }
  // while the payment screen is open the app asks the server by itself (no need to tap "I paid")
  var payBusy = false;
  async function payLook(id) {
    if (!id || payBusy || document.hidden) return;
    payBusy = true;
    try {
      var r = await Api.post('/api/tkcheck', { id: id });
      if (r && r.paid) tkDone(r);
    } catch (e) { /* try again later */ }
    payBusy = false;
  }
  function payTick() {
    if (G.order && G.tab === 'task' && G.tsub === 'create' && !G.busy) payLook(G.order.id);
  }
  setInterval(payTick, 12000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(payTick, 2500); }); // back from the wallet

  // ---------- Refer Friends page ----------
  var RFI = {
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="12" height="15" rx="2.5" fill="#fff" stroke="#fff" stroke-width="1.5"/><rect x="9" y="3" width="8" height="4" rx="1.5" fill="#8fd0ff" stroke="#fff" stroke-width="1.5"/></svg>',
    share: '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#fff" stroke="#fff" stroke-width="2"><circle cx="8" cy="16" r="4.2"/><circle cx="24" cy="7" r="4.2"/><circle cx="24" cy="25" r="4.2"/><path d="M11 14.5l10-5.5M11 17.5l10 5.5" fill="none" stroke-width="2.6"/></g></svg>',
    bag: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 10l4 8h16l4-8-6 3-6-5-6 5z" fill="#c98a1c" stroke="#7a4a08" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 18C8 28 6 40 10 50q4 8 22 8t22-8c4-10 2-22-14-32z" fill="#f5b81a" stroke="#7a4a08" stroke-width="2.6" stroke-linejoin="round"/><text x="32" y="47" text-anchor="middle" font-family="Lilita One,Arial,sans-serif" font-size="26" fill="#8a5a08" stroke="#fff3b0" stroke-width="1">$</text></svg>',
    ppl: '<svg viewBox="0 0 64 56" aria-hidden="true"><g stroke="#1a2a4a" stroke-width="1.8"><circle cx="16" cy="18" r="7" fill="#ffd9b0"/><path d="M4 48q0-18 12-18t12 18z" fill="#3b86e8"/><circle cx="48" cy="18" r="7" fill="#ffd9b0"/><path d="M36 48q0-18 12-18t12 18z" fill="#f08a3a"/><circle cx="32" cy="14" r="8" fill="#ffd9b0"/><path d="M18 52q0-22 14-22t14 22z" fill="#3fbf4a"/></g></svg>',
    gift: '<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M14 36h52v36H14z" fill="#ffc233" stroke="#b36a00" stroke-width="3"/><path d="M10 26h60v14H10z" fill="#ffd45a" stroke="#b36a00" stroke-width="3"/><path d="M34 26h12v46H34z" fill="#e8302c" stroke="#8a1010" stroke-width="2.5"/><path d="M40 26C30 8 14 14 22 24zM40 26C50 8 66 14 58 24z" fill="#e8302c" stroke="#8a1010" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    crown: '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M4 26L2 8l10 8 8-12 8 12 10-8-2 18z" fill="#ffd24d" stroke="#b36a00" stroke-width="2.4" stroke-linejoin="round"/></svg>'
  };
  function agoText(ts) {
    var m = Math.floor(Math.max(0, now() - ts) / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
    if (m < 2) return t('d_now');
    if (h < 1) return t('d_min', { n: m });
    if (d < 1) return t('d_hour', { n: h });
    return t('d_day', { n: d });
  }
  var AV_COL = ['#3b9be8', '#e8683b', '#8a5ae0', '#2fb04a', '#e8a21c', '#d6479a', '#19a8b8'];
  function avatar(e) {
    var ch = Array.from(String(e.n || '?').trim())[0] || '?';
    return '<div class="av" style="background:' + AV_COL[Math.abs(Number(e.id) || 0) % AV_COL.length] + '">' + esc(ch.toUpperCase()) + '</div>';
  }
  // 3 levels: shown only when the admin switched level 2 or 3 on (join reward or commission above 0)
  function teamV() {
    var r = CFG.referral || {}, pc = r.pctL || [r.pct || 0, 0, 0], cn = r.coinsL || [r.coins || 0, 0, 0];
    if (!(pc[1] > 0 || pc[2] > 0 || cn[1] > 0 || cn[2] > 0)) return '';
    var cnt = st.refCnt || [0, 0, 0], lv = st.refLv || [0, 0, 0], names = [t('rf_lv1'), t('rf_lv2'), t('rf_lv3')];
    var rows = [0, 1, 2].map(function (i) {
      if (!(pc[i] > 0 || cn[i] > 0)) return '';
      return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 2px;border-top:1px dashed #d9c08a"><span style="font:800 14px Nunito,sans-serif;color:#7a4a00">' + esc(names[i]) + (pc[i] > 0 ? ' · <b>' + pc[i] + '%</b>' : '') + '<br><small style="font-weight:700;color:#a07a3a">' + esc(t('rf_ppl', { n: num(cnt[i] || 0) })) + '</small></span><b style="font:400 20px var(--hf);color:#2a6e12">+' + num(lv[i] || 0) + '</b></div>';
    }).join('');
    return '<div class="box" style="display:block;padding:10px 14px"><b style="font:400 20px var(--hf);color:#7a4a00">' + esc(t('rf_team')) + '</b>' + rows + '</div>';
  }
  function friendsV() {
    var pf = pgSlice('refs', Array.isArray(st.refs) ? st.refs : [], 5), refs = pf.items;
    var coinI = '<img alt="" src="ui-i_gold.png">';
    var rows = refs.map(function (e) {
      return '<div class="rr">' + avatar(e) + '<div class="rm"><b>' + esc(e.n || 'Player') + '</b><small>' + esc(t('rf_join', { d: agoText(e.t) })) + '</small></div>' +
        '<div class="rp"><span class="gp">+' + num(e.a || 0) + coinI + '</span>' + (e.c > 0 ? '<span class="gp b">+' + num(e.c) + coinI + '</span>' : '') + (e.p > 0 ? '<span class="gp b">+' + num(e.p) + '<img alt="" src="ui-i_pond.png"></span>' : '') + '</div></div>';
    }).join('');
    var topH = '<div class="top"><div class="mas"><img alt="" src="' + S.ch + '"><i></i></div><div class="gf">' + RFI.gift + '</div>' +
      '<div class="sign"><span class="lf l">' + SH.leaf + '</span><span class="lf r">' + SH.leaf + '</span><span class="crn">' + RFI.crown + '</span>' +
      '<h1>' + esc(String(t('ftitle')).split(' ')[0]) + '<b>' + esc(String(t('ftitle')).split(' ').slice(1).join(' ')) + '</b></h1><div class="rbn">' + esc(t('fsub')) + '</div></div></div>';
    return '<div class="pg rf">' + topH + '<div class="bd2">' +
      '<div class="rib">' + esc(t('rf_link')) + '</div>' +
      '<div class="box"><div class="lk"><div class="lkb"><i>' + RFI.link + '</i><span>' + esc(refLink()) + '</span></div><button class="cpb" ' + tg('copy') + '>' + RFI.copy + esc(t('rf_copy')) + '</button></div></div>' +
      '<div class="two"><div class="tile2">' + coinI + '<div><b>' + num(CFG.referral.coins) + '</b><small>' + esc(t('cpf')) + '</small></div></div>' +
      '<div class="tile2 bl"><div style="font-size:40px;line-height:1">💰</div><div><b>' + num(CFG.referral.pct || 0) + '%</b><small>' + esc(t('cpl')) + '</small></div></div></div>' +
      inviteTasks() +
      '<div class="box earn"><div>' + RFI.bag + '<span><small>' + esc(t('rf_earn')) + '</small><b>' + num(st.refEarn || 0) + ' <em>' + esc(t('rf_coins')) + '</em></b></span></div>' +
      '<div>' + RFI.ppl + '<span><small>' + esc(t('rf_total')) + '</small><b>' + num(st.friends || 0) + '</b></span></div></div>' +
      teamV() +
      (CFG.referral.pond > 0 ? '<div class="cm">🌊 ' + esc(t('rf_pond', { p: CFG.referral.pond })) + '<br><b>' + esc(t('rf_pearn')) + ': ' + num(st.refPond || 0) + ' $POND</b></div>' : '') +
      (CFG.referral.pct ? '<div class="cm">💰 ' + esc(t('rf_com', { p: CFG.referral.pct })) + '</div>' : '') +
      '<button class="shb" ' + tg('share') + '>' + RFI.share + esc(t('share')) + '</button>' +
      '<div class="rtab">' + RFI.ppl + esc(t('refs')) + ' <small>' + esc(t('rf_last')) + '</small></div>' +
      '<div class="rl">' + (rows || '<div class="none">' + esc(t('rf_none')) + '</div>') + '</div>' + pgBar('pgset', 'refs:', pf.p, pf.pages) + '</div></div>';
  }

  // ---------- Profile page (replaces the old Wallet page) ----------
  var HIST_MAX = 15; // the server keeps the same number, older records are removed by the server (TTL)
  var PIC = {
    promo: '<svg viewBox="0 0 40 40" width="40" height="40"><rect x="6" y="17" width="28" height="19" rx="3" fill="#ff5a6e" stroke="#a82238" stroke-width="2"/><rect x="4" y="12" width="32" height="8" rx="3" fill="#ff8a96" stroke="#a82238" stroke-width="2"/><rect x="18" y="12" width="5" height="24" fill="#ffd45a" stroke="#b06f00" stroke-width="1.5"/><path d="M20 12 Q12 2 9 8 Q8 13 20 12 Q32 13 31 8 Q28 2 20 12Z" fill="#ffd45a" stroke="#b06f00" stroke-width="2"/></svg>',
    wd: '<svg viewBox="0 0 40 40" width="40" height="40"><rect x="4" y="12" width="30" height="22" rx="5" fill="#c98a3c" stroke="#6a3f10" stroke-width="2.4"/><rect x="8" y="6" width="22" height="12" rx="2" fill="#6fd24a" stroke="#2a7a12" stroke-width="2"/><circle cx="19" cy="12" r="3.2" fill="#e8ffd0" stroke="#2a7a12" stroke-width="1.5"/><rect x="24" y="19" width="13" height="9" rx="4" fill="#e7b25f" stroke="#6a3f10" stroke-width="2.2"/><circle cx="29" cy="23.5" r="1.8" fill="#6a3f10"/></svg>',
    dep: '<svg viewBox="0 0 40 40" width="40" height="40"><path d="M14 4h12v12h6L20 28 8 16h6z" fill="#3fb0ff" stroke="#0b4f9a" stroke-width="2.4" stroke-linejoin="round"/><path d="M4 26h32v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#ffc233" stroke="#b06f00" stroke-width="2.4"/><path d="M4 26h32" stroke="#b06f00" stroke-width="2.4"/></svg>',
    hist: '<svg viewBox="0 0 40 40" width="36" height="36"><circle cx="21" cy="21" r="14" fill="#fff6c8" stroke="#e6a70a" stroke-width="3"/><path d="M21 12v10l7 4" stroke="#b06f00" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M4 14l2 8 7-4" stroke="#e6a70a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ref: '<svg viewBox="0 0 40 40" width="38" height="38"><path d="M20 3l5 11 12 1.4-9 8 2.7 11.8L20 28.8 9.3 35.2 12 23.4 3 15.4 15 14z" fill="#ffc233" stroke="#c77f00" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    set: '<svg viewBox="0 0 40 40" width="38" height="38"><path d="M17 3h6l1 5 3 1.5 4.5-2.6 4.2 4.2-2.6 4.5L34 18v4l-5 1-1.5 3 2.6 4.5-4.2 4.2-4.5-2.6L18 34l-1 3h-4l-1-5-3-1.5-4.5 2.6-4.2-4.2 2.6-4.5L2 23v-6l5-1 1.5-3-2.6-4.5L10 4.2l4.5 2.6z" transform="translate(1 0) scale(.95)" fill="#3fa0ff" stroke="#0b4f9a" stroke-width="2.2" stroke-linejoin="round"/><circle cx="20" cy="20" r="6" fill="#e8f4ff" stroke="#0b4f9a" stroke-width="2.2"/></svg>',
    sup: '<svg viewBox="0 0 40 40" width="38" height="38"><path d="M7 24v-5a13 13 0 0 1 26 0v5" fill="none" stroke="#1b78d6" stroke-width="4" stroke-linecap="round"/><rect x="4" y="22" width="8" height="12" rx="4" fill="#3fa0ff" stroke="#0b4f9a" stroke-width="2.2"/><rect x="28" y="22" width="8" height="12" rx="4" fill="#3fa0ff" stroke="#0b4f9a" stroke-width="2.2"/><path d="M32 34q0 4-8 4" fill="none" stroke="#1b78d6" stroke-width="3" stroke-linecap="round"/></svg>',
    abt: '<svg viewBox="0 0 40 40" width="38" height="38"><circle cx="20" cy="20" r="16" fill="#4cc23a" stroke="#1f7a1a" stroke-width="2.6"/><circle cx="20" cy="12.5" r="2.4" fill="#fff"/><rect x="17.6" y="17" width="4.8" height="13" rx="2.4" fill="#fff"/></svg>',
    ok: '<svg viewBox="0 0 40 44" width="44" height="48"><path d="M20 2l16 6v12c0 11-7 19-16 22C11 39 4 31 4 20V8z" fill="#2fbf3a" stroke="#136b1a" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 22l6 6 11-13" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="3" y="5" width="18" height="16" rx="3" fill="#4cc23a" stroke="#1f7a1a" stroke-width="1.8"/><rect x="3" y="5" width="18" height="5" rx="2" fill="#2f9a2a"/><path d="M8 3v4M16 3v4" stroke="#1f7a1a" stroke-width="2" stroke-linecap="round"/><g fill="#e8ffd0"><circle cx="8" cy="14" r="1.2"/><circle cx="12" cy="14" r="1.2"/><circle cx="16" cy="14" r="1.2"/><circle cx="8" cy="18" r="1.2"/><circle cx="12" cy="18" r="1.2"/></g></svg>',
    crown: '<svg viewBox="0 0 24 20" width="18" height="15"><path d="M2 17L1 5l6 5 5-8 5 8 6-5-1 12z" fill="#ffc233" stroke="#b06f00" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 20h4L19 9l-4-4L4 16z" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></svg>',
    coins: '<svg viewBox="0 0 64 64"><g stroke="#a86a00" stroke-width="2.4"><ellipse cx="24" cy="50" rx="18" ry="7" fill="#f5b81a"/><path d="M6 44v6c0 4 8 7 18 7s18-3 18-7v-6z" fill="#f0a30a"/><ellipse cx="24" cy="44" rx="18" ry="7" fill="#ffd24d"/><ellipse cx="42" cy="32" rx="16" ry="6.5" fill="#f5b81a"/><path d="M26 26v6c0 3.6 7 6.5 16 6.5s16-2.900 16-6.500v-6z" fill="#f0a30a"/><ellipse cx="42" cy="26" rx="16" ry="6.5" fill="#ffd24d"/><ellipse cx="28" cy="16" rx="15" ry="6" fill="#f5b81a"/><path d="M13 10v6c0 3.300 6.700 6 15 6s15-2.700 15-6v-6z" fill="#f0a30a"/><ellipse cx="28" cy="10" rx="15" ry="6" fill="#ffe27a"/></g></svg>',
    gem: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#1e8fe8" stroke="#0b4f9a" stroke-width="3"/><circle cx="32" cy="32" r="22" fill="#4fc3ff"/><ellipse cx="24" cy="21" rx="10" ry="6" fill="#d9f4ff" transform="rotate(-30 24 21)"/><circle cx="42" cy="44" r="5" fill="#8fe0ff" opacity=".8"/></svg>',
    leaf: '<svg viewBox="0 0 70 80"><g stroke="#1f6a14" stroke-width="2.5" stroke-linejoin="round"><path d="M6 70C0 40 14 14 44 6c4 30-8 54-38 64z" fill="#3fb02a"/><path d="M6 70C20 46 30 30 44 6" fill="none" stroke="#a6f08a"/><path d="M34 74c-6-22 2-44 26-56 6 24-4 46-26 56z" fill="#59c93a"/></g></svg>',
    chev: '<svg viewBox="0 0 12 20" width="12" height="18"><path d="M2 2l8 8-8 8" fill="none" stroke="#1b4a9c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function joinedText() {
    var j = Number(ME.joined) || 0;
    if (!j) return '';
    var d = Math.floor((now() - j) / 86400000);
    return d <= 0 ? t('pr_today') : t('pr_ago', { n: d });
  }
  function avatarHTML() {
    var u = null;
    try { u = TG && TG.initDataUnsafe && TG.initDataUnsafe.user; } catch (e) { /* ignore */ }
    var init = esc(String(ME.name || 'G').trim().charAt(0).toUpperCase() || 'G');
    return '<div class="pav">' + (u && u.photo_url ? '<img alt="" src="' + esc(u.photo_url) + '" referrerpolicy="no-referrer" onerror="this.remove()">' : '') + '<span>' + init + '</span></div>';
  }

  // deposits + withdrawals mixed, newest first, last 15 only
  function historyItems() {
    var list = [];
    (st.wd || []).forEach(function (w) { list.push({ k: 'wd', t: w.t, w: w }); });
    (st.deps || []).forEach(function (d) { list.push({ k: 'dep', t: d.t, d: d }); });
    list.sort(function (a, b) { return b.t - a.t; });
    return list.slice(0, HIST_MAX);
  }
  function histRow(x) {
    var time = new Date(x.t).toLocaleDateString([], { day: 'numeric', month: 'short' }) + ', ' + new Date(x.t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (x.k === 'dep') {
      return '<div class="hr"><i class="hi hdp">' + PIC.dep + '</i><div class="ht"><b>' + esc(t('dep')) + '</b><small>' + esc(time) + ' · ' + esc(String(x.d.ton)) + ' Gram</small></div>' +
        '<div class="hv"><b class="pos">+' + num(x.d.gold) + ' ' + esc(t('gold')) + '</b><span class="bdg2 ok">' + esc(t('wd_paid')) + '</span></div></div>';
    }
    var w = x.w, s = w.st === 'paid' ? 'ok' : w.st === 'rejected' ? 'no' : 'wt';
    var label = w.st === 'pending' || w.st === 'paying' || w.st === 'unclear' ? (w.st === 'pending' ? t('wd_pending') : t('wd_' + w.st)) : t('wd_' + w.st);
    return '<div class="hr"><i class="hi hwd">' + PIC.wd + '</i><div class="ht"><b>' + esc(t('wdbtn')) + '</b><small>' + esc(time) + ' · ' + esc(w.addr.slice(0, 5) + '…' + w.addr.slice(-4)) + '</small></div>' +
      '<div class="hv"><b class="neg">-' + pnum(w.amt) + ' $POND</b><span class="bdg2 ' + s + '">' + esc(label) + '</span></div></div>';
  }

  var CHANNELS = [['support', '🛟', 'k1'], ['payout', '💸', 'k2'], ['promo', '🎁', 'k3'], ['official', '📣', 'k4']];
  function profileV() {
    var ton = st.pnd / CFG.pondPerTon;
    var name = ME.name || 'Guest';
    return '<div class="pg pr">' +
      '<div class="prh"><i class="lf l">' + PIC.leaf + '</i><i class="lf r">' + PIC.leaf + '</i><div class="sign"><h1>' + esc(t('pr_title')) + '</h1><p>' + esc(t('pr_sub')) + '</p></div></div><div class="prb">' +
      (st.locked ? '<div class="cd warn">' + esc(t('lockedb')) + '</div>' : '') +
      (CFG.withdrawOn === false ? '<div class="cd warn">' + esc(t('m_wdpaused')) + '</div>' : '') +
      // user card
      '<div class="pcard"><div class="pl">' + avatarHTML() + '<i class="pen">' + PIC.edit + '</i></div>' +
      '<div class="pm"><b class="pn2">' + esc(name) + '</b>' +
      '<span class="vip">' + (ME.vip ? PIC.crown + ' ' + esc(t('pr_vip')) : esc(t('pr_member'))) + '</span>' +
      '<div class="jn">' + PIC.cal + '<span>' + esc(joinedText()) + '</span></div></div>' +
      '<div class="pv">' + PIC.ok + '<b>' + esc(st.locked ? t('pr_review') : t('pr_verified')) + '</b></div></div>' +
      // balances
      '<div class="bal"><div class="bx gd">' + PIC.coins + '<span><small>' + esc(t('gold')) + '</small><b>' + num(st.coins) + '</b><em>' + usd(st.coins) + '</em></span></div>' +
      '<div class="bx pd">' + PIC.gem + '<span><small>$POND</small><b>' + pnum(st.pnd) + '</b><em>≈ ' + ton.toFixed(4) + ' Gram</em></span></div></div>' +
      // promo | withdraw
      '<div class="acts"><button class="ab pu" ' + tg('sheet', 'promo') + '>' + PIC.promo + '<span>' + esc(t('pr_promo')) + '</span></button>' +
      '<button class="ab gr" ' + tg('sheet', 'withdraw') + '>' + PIC.wd + '<span>' + esc(t('wdbtn')) + '</span></button>' +
      '</div>' +
      (CFG.convert ? '<div class="acts"><button class="ab pu" style="flex:1" ' + tg('sheet', 'convert') + '>' + PIC.coins + '<span>' + esc(t('cv_btn')) + '</span></button></div>' : '') +
      // menu
      '<div class="menu">' +
      '<button ' + tg('toref') + '><i>' + PIC.ref + '</i><span>' + esc(t('pr_ref')) + '</span>' + PIC.chev + '</button>' +
      '<button ' + tg('sheet', 'leaders') + '><i style="font-size:30px;line-height:1">🏆</i><span>' + esc(t('pr_leaders')) + '</span>' + PIC.chev + '</button>' +
      '<button ' + tg('sheet', 'history') + '><i>' + PIC.hist + '</i><span>' + esc(t('hist')) + '</span>' + PIC.chev + '</button>' +
      '<button ' + tg('settings') + '><i>' + PIC.set + '</i><span>' + esc(t('pr_settings')) + '</span>' + PIC.chev + '</button>' +
      '<button ' + tg('support') + '><i>' + PIC.sup + '</i><span>' + esc(t('pr_support')) + '</span>' + PIC.chev + '</button>' +
      '<button ' + tg('lang') + '><i style="color:#1b3fa0">' + IC.globe.replace('width="25" height="25"', 'width="32" height="32"') + '</i><span>' + esc(t('lang')) + '</span>' + PIC.chev + '</button>' +
      '<button ' + tg('about') + '><i>' + PIC.abt + '</i><span>' + esc(t('pr_about')) + '</span>' + PIC.chev + '</button>' +
      '<button ' + tg('privacy') + '><i>' + PIC.abt + '</i><span>' + esc(t('pr_privacy')) + '</span>' + PIC.chev + '</button></div>' +
      '<div class="chs"><b>' + esc(t('pr_channels')) + '</b>' + CHANNELS.map(function (c) {
        return '<button class="chb ' + c[2] + '" ' + tg('ch', c[0]) + '><i>' + c[1] + '</i><span>' + esc(t('ch_' + c[0])) + '</span>' + PIC.chev + '</button>';
      }).join('') + '</div>' +
      '</div></div>';
  }

  // bottom sheets opened from the profile buttons
  function sheetBody(kind) {
    if (kind === 'promo') {
      return '<h3>🎁 ' + esc(t('promo')) + '</h3><div class="note" style="margin-bottom:10px">' + esc(t('promosub')) + '</div>' +
        '<div class="row"><input id="pc" class="inp" maxlength="32" autocomplete="off" autocapitalize="characters" placeholder="' + esc(t('code')) + '"><button class="bt sm" ' + tg('promo') + '>' + esc(t('claim')) + '</button></div>';
    }
    if (kind === 'leaders') {
      return '<h3>🏆 ' + esc(t('lb_title')) + '</h3><div class="note" style="margin-bottom:10px">' + esc(t('lb_sub')) + '</div><div id="ldb"><div class="hnone">…</div></div>';
    }
    if (kind === 'history') {
      var hi = historyItems();
      return '<h3>' + esc(t('hist')) + '</h3><div class="pr"><div class="hbox"><div class="hbd">' +
        (hi.length ? hi.map(histRow).join('') : '<div class="hnone">' + esc(t('pr_nohist')) + '</div>') + '</div></div></div>';
    }
    if (kind === 'convert' && CFG.convert) {
      var c = CFG.convert, fr = st.friends || 0, okRef = fr >= c.refs;
      return '<div class="wdh"><div class="wdi">' + PIC.coins + '</div><h3>' + esc(t('cv_title')) + '</h3></div>' +
        rulesBox([t('cv_rate', { n: num(c.rate) }), t('cv_minrule', { n: num(c.min) }), t('cv_refrule', { n: c.refs })]) +
        '<div class="wdw" style="' + (okRef ? 'background:#e6f8d6;color:#2a6e12' : '') + '">' + (okRef ? '✅ ' : '🔒 ') + esc(t('cv_friends', { a: fr, b: c.refs })) + '</div>' +
        (okRef ? '' : '<button class="bt c" style="width:100%" ' + tg('toref') + '>👥 ' + esc(t('cv_invite')) + '</button>') +
        '<label class="wdl" for="cg">' + esc(t('cv_amt', { n: num(st.coins) })) + '</label>' +
        '<input id="cg" class="inp" style="width:100%;box-sizing:border-box" type="number" inputmode="numeric" min="' + c.min + '" placeholder="' + c.min + '">' +
        '<div class="wdq"><button ' + tg('cvmin') + '>' + esc(t('wd_min')) + '</button><button ' + tg('cvmax') + '>MAX</button></div>' +
        '<div class="wdg" id="cget"></div>' +
        '<button class="bt y wdgo" ' + (okRef ? '' : 'style="opacity:.55" ') + tg('convert') + '>' + PIC.coins + '<span>' + esc(t('cv_go')) + '</span></button>';
    }
    if (kind === 'withdraw') {
      var pn = Math.floor(st.pnd);
      return '<div class="wdh"><div class="wdi">' + PIC.wd + '</div><h3>' + esc(t('wdtitle')) + '</h3></div>' +
        rulesBox([t('wr_min', { n: pnum(CFG.minWithdraw), g: (CFG.minWithdraw / CFG.pondPerTon).toFixed(2) }), t('wr_rate', { n: pnum(CFG.pondPerTon) }), t('wr_max', { n: CFG.maxPendingWd || 3 }), t('wr_check')]) +
        '<div id="wdads">' + wdAdsBox() + '</div>' +
        (pn < CFG.minWithdraw ? '<div class="wdw">⚠️ ' + esc(t('wr_more', { n: pnum(CFG.minWithdraw - pn) })) + '</div>' : '') +
        (CFG.withdrawOn === false ? '<div class="wdw">' + esc(t('m_wdpaused')) + '</div>' : '') +
        '<div class="wdbal"><img alt="" src="ui-i_pond.png"><div><small>' + esc(t('wd_bal')) + '</small><b>' + pnum(pn) + '</b><em>' + esc(t('wd_gram', { n: (st.pnd / CFG.pondPerTon).toFixed(4) })) + '</em></div></div>' +
        '<label class="wdl" for="wa">' + esc(t('wd_addr_l')) + '</label>' +
        '<div class="wdr"><input id="wa" class="inp" maxlength="70" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t('wdaddr')) + '"><button class="wdp" ' + tg('wdpaste') + '>' + esc(t('wd_paste')) + '</button></div>' +
        '<label class="wdl" for="wn">' + esc(t('wd_amt_l')) + '</label>' +
        '<input id="wn" class="inp" type="number" inputmode="numeric" min="' + CFG.minWithdraw + '" placeholder="' + esc(t('wdamt')) + '">' +
        '<div class="wdq"><button ' + tg('wdmin') + '>' + esc(t('wd_min')) + '</button><button ' + tg('wdhalf') + '>50%</button><button ' + tg('wall') + '>MAX</button></div>' +
        '<div class="wdg" id="wget"></div>' +
        '<button class="bt y wdgo" ' + tg('withdraw') + '>' + PIC.wd + '<span>' + esc(t('wdbtn')) + '</span></button>' +
        '<div class="wdn">' + esc(t('wd_note')) + '</div>';
    }
    // about
    return aboutV();
  }
  // the rules of Withdraw / Convert, big enough to read
  // Withdraw page: how many Adsgram ads are done (the server counts only ads that Adsgram confirms)
  function wdAdsBox() {
    var need = CFG.wdAds || 0, age = CFG.wdAge || 0;
    if (!need && !age) return '';
    var have = Math.min(need, st.vads || 0), done = have >= need, slots = '';
    for (var i = 0; i < need && i < 10; i++) {
      slots += '<span style="width:44px;height:44px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font:900 20px Nunito,sans-serif;border:3px solid ' +
        (i < have ? '#2f8f1c;background:#58c233;color:#fff' : '#d9bd7e;background:#fff;color:#b8934a') + '">' + (i < have ? '✓' : i + 1) + '</span>';
    }
    return '<div style="margin:0 0 12px;padding:14px;border-radius:20px;text-align:center;border:3px solid ' + (done ? '#8fd46c;background:#eafbe0' : '#ffb938;background:#fff4d6') + ';color:#5a3500;font:800 15px/1.5 Nunito,sans-serif">' +
      (need ? '<div style="font:400 21px var(--hf)">📺 ' + esc(t('wa_t', { n: need })) + '</div>' +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:10px 0">' + slots + '</div>' +
        '<div>' + esc(done ? t('wa_ok') : t('wa_p', { a: have, b: need })) + '</div>' +
        '<div style="font-size:13px;opacity:.8">' + esc(t('wa_each')) + '</div>' +
        (done ? '' : '<button class="bt y" style="width:100%;margin-top:10px" ' + tg('wdads') + '>▶ ' + esc(t('wa_go')) + '</button>') : '') +
      (age ? '<div style="margin-top:8px;font-size:13px">🕐 ' + esc(t('wa_age', { n: age })) + '</div>' : '') +
      '</div>';
  }
  // Adsgram tells the server a few seconds after an ad, so ask for the newest number when the page opens
  async function wdAdsRefresh() {
    if (!CFG.wdAds || (st.vads || 0) >= CFG.wdAds) return;
    try {
      var r = await Api.post('/api/login', { dev: getDev(), fp: getFp(), ts: '' });
      setState(r);
      var box = document.getElementById('wdads');
      if (box) box.innerHTML = wdAdsBox();
    } catch (e) { /* keep the old number */ }
  }

  function rulesBox(lines) {
    return '<div style="margin:0 0 12px;padding:10px 14px;border-radius:18px;border:3px solid #e2c88e;background:#fff;font:800 15px/1.65 Nunito,sans-serif;color:#5a3500;text-align:start">' +
      lines.map(function (x) { return '<div>📌 ' + esc(x) + '</div>'; }).join('') + '</div>';
  }
  // About Pond Master: short sections so nobody is confused about gold, $POND, tasks and risk
  function aboutV() {
    var tk = CFG.tk || {}, pk = tk.packs || [], a = pk[0], z = pk[pk.length - 1];
    var sec = function (h, p) { return '<h4>' + esc(t(h)) + '</h4><p>' + p + '</p>'; };
    return '<h3>🐟 Pond Master</h3><div class="ab">' +
      sec('ab_h1', esc(t('ab_p1'))) +
      sec('ab_h2', esc(t('ab_p2') + (CFG.convert ? ' ' + t('cv_about', { r: CFG.convert.rate, m: num(CFG.convert.min), f: CFG.convert.refs }) : ''))) +
      sec('ab_h3', esc(t('ab_p3', { pond: pnum(CFG.pondPerTon), min: pnum(CFG.minWithdraw) }))) +
      sec('ab_h4', esc(t('ab_p4'))) +
      (a && z ? sec('ab_h5', esc(t('ab_p5', { a: num(a.count), p: a.ton, b: num(z.count), q: z.ton, r: tk.reward || '' }))) : '') +
      '<div class="warn2"><h4 style="margin-top:0">' + esc(t('ab_h6')) + '</h4><p>' + esc(t('ab_p6')) + '</p></div></div>';
  }
  // Referral leaderboard (top 30). The server keeps it for 60 seconds, the app too.
  function leadersHTML(r) {
    var medal = ['🥇', '🥈', '🥉'], list = (r && r.leaders) || [];
    if (!list.length) return '<div class="hnone">' + esc(t('lb_none')) + '</div>';
    var row = 'display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;margin-bottom:6px;';
    var h = list.map(function (x) {
      return '<div style="' + row + 'background:' + (x.me ? '#ffe08a;border:2px solid #e6a70a' : '#fff6dc') + '"><b style="width:34px;text-align:center;font:400 18px var(--hf);color:#7a4a00">' + (medal[x.r - 1] || x.r) + '</b>' +
        '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:800 14px Nunito,sans-serif;color:#5a3500">' + esc(x.n) + '</span>' +
        '<b style="font:800 14px Nunito,sans-serif;color:#2f7a12;white-space:nowrap">👥 ' + num(x.f) + '</b></div>';
    }).join('');
    var inTop = list.some(function (x) { return x.me; });
    if (r.me && !inTop) h += '<div style="' + row + 'background:#ffe08a;border:2px solid #e6a70a;justify-content:center;font:800 14px Nunito,sans-serif;color:#5a3500">' + esc(t('lb_me', { r: num(r.me.rank), f: num(r.me.f) })) + '</div>';
    return h;
  }
  function loadLeaders(box) {
    if (!box) return;
    var c = G.ldr;
    if (c && Date.now() - c.at < 60000) { box.innerHTML = leadersHTML(c.r); return; }
    Api.post('/api/leaders', {}).then(function (r) {
      G.ldr = { at: Date.now(), r: r };
      if (box.isConnected) box.innerHTML = leadersHTML(r);
    }).catch(function () {
      if (box.isConnected) box.innerHTML = '<div class="hnone">' + esc(t('lb_err')) + '</div>';
    });
  }
  function openSheet(kind) {
    G.shut();
    var d = document.createElement('div');
    d.className = 'modal'; d.setAttribute('data-a', 'shut');
    d.innerHTML = '<div class="sheet' + (kind === 'withdraw' || kind === 'convert' ? ' wdx' : '') + '" data-a="keep" style="overflow-y:auto">' + sheetBody(kind) +
      '<button class="bt sm c" style="width:100%;margin-top:12px" data-a="shut">' + esc(t('close')) + '</button></div>';
    $('#app').append(d);
    if (kind === 'leaders') loadLeaders(d.querySelector('#ldb'));
    if (kind === 'convert') {
      var cg = d.querySelector('#cg');
      if (cg) cg.addEventListener('input', cvCalc);
      cvCalc();
    }
    if (kind === 'withdraw') {
      var wn = d.querySelector('#wn');
      if (wn) wn.addEventListener('input', wdCalc);
      wdCalc();
      wdAdsRefresh();
    }
  }

  // Convert page: "You will get N $POND" follows what the player types
  function cvCalc() {
    var el = $('#cget'), inp = $('#cg');
    if (!el || !inp) return;
    var n = Math.max(0, Math.floor(Number(inp.value)) || 0);
    el.innerHTML = esc(t('cv_get', { n: '\u0001' })).replace('\u0001', '<b>' + pnum(Math.floor(n / CFG.convert.rate)) + '</b>');
  }

  // Withdraw page: "You will receive ≈ x Gram" follows what the player types
  function wdCalc() {
    var el = $('#wget'), inp = $('#wn');
    if (!el || !inp) return;
    var n = Math.max(0, Math.floor(Number(inp.value)) || 0);
    el.innerHTML = esc(t('wd_get', { n: '\u0001' })).replace('\u0001', '<b>' + (n / CFG.pondPerTon).toFixed(4) + '</b>');
  }

  // Feed bought: small "Buy successful" pop in the middle of the screen (about 1.4 s, never blocks a tap)
  function buyFx(id, n) {
    var d = document.createElement('div');
    d.className = 'bfx';
    var sp = '';
    ['⭐:-26%:12%:0s', '✨:112%:8%:.12s', '⭐:-18%:78%:.2s', '✨:108%:70%:.3s', '💫:50%:-34%:.08s'].forEach(function (x) {
      var p = x.split(':');
      sp += '<span class="bfs" style="left:' + p[1] + ';top:' + p[2] + ';animation-delay:' + p[3] + '">' + p[0] + '</span>';
    });
    d.innerHTML = '<div class="bfc"><div class="bfk"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2fb83a" stroke="#fff" stroke-width="1.6"/><path d="M6.5 12.5l3.6 3.6 7.4-7.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      '<div class="bfb">' + bag(id) + '</div><b>' + esc(t('buyok')) + '</b><span>' + esc(t('fd_' + id)) + ' ×' + n + '</span>' + sp + '</div>';
    $('#app').append(d);
    setTimeout(function () { d.remove(); }, 1500);
  }

  // Promo code claimed: big "Congratulations" window with confetti and the reward. Tap anywhere or the button to close it.
  function showPromoCongrats(kind, amt) {
    var cols = ['#ffd62e', '#ff6a5a', '#4aa8ff', '#7ff040', '#b184ff', '#ff9ad5'], conf = '';
    for (var k = 0; k < 32; k++) {
      conf += '<i style="left:' + Math.round(Math.random() * 100) + '%;background:' + cols[k % cols.length] + ';animation-delay:' + (Math.random() * 1.2).toFixed(2) + 's;animation-duration:' + (2 + Math.random() * 1.6).toFixed(2) + 's"></i>';
    }
    var isPond = kind === 'pond';
    var icon = isPond ? '🫧' : '🪙';
    var line = amt ? esc(t(isPond ? 'pc_pond' : 'pc_gold', { n: amt })) : esc(t('pc_any'));
    var d = document.createElement('div');
    d.className = 'modal cgm';
    d.setAttribute('data-a', 'shut');
    d.innerHTML = '<div class="cgc"><div class="cgf">' + conf + '</div><div class="cgs" data-a="keep"><div class="cgr"></div>' +
      '<div class="cgfish cgem">' + icon + '</div>' +
      '<h2>🎉 ' + esc(t('cg_title')) + '</h2>' +
      '<p style="font-size:20px">' + esc(t('pc_sub')) + '</p>' +
      '<div class="cgrw">' + line + '</div>' +
      '<span class="cgown">✅ ' + esc(t('pc_note')) + '</span>' +
      '<button class="bt y" data-a="shut">' + esc(t('cg_btn')) + '</button></div></div>';
    $('#app').append(d);
  }

  // Fish bought: big "Congratulations" window with confetti. Tap anywhere or the button to close it.
  function showCongrats(id) {
    var f = by(id);
    if (!f) return;
    var lim = (CFG.fishMax && CFG.fishMax[id] !== undefined) ? CFG.fishMax[id] : CFG.perType;
    var cols = ['#ffd62e', '#ff6a5a', '#4aa8ff', '#7ff040', '#b184ff', '#ff9ad5'], conf = '';
    for (var k = 0; k < 28; k++) {
      conf += '<i style="left:' + Math.round(Math.random() * 100) + '%;background:' + cols[k % cols.length] + ';animation-delay:' + (Math.random() * 1.2).toFixed(2) + 's;animation-duration:' + (2 + Math.random() * 1.6).toFixed(2) + 's"></i>';
    }
    var d = document.createElement('div');
    d.className = 'modal cgm';
    d.setAttribute('data-a', 'shut');
    d.innerHTML = '<div class="cgc"><div class="cgf">' + conf + '</div><div class="cgs" data-a="keep"><div class="cgr"></div>' +
      '<div class="cgfish"><img alt="" src="' + f.h + '"></div>' +
      '<h2>🎉 ' + esc(t('cg_title')) + '</h2><p>' + esc(t('cg_sub', { n: fname(f) })) + '</p>' +
      '<span class="cgown">' + esc(t('own2', { a: Math.min(owned(id), lim), b: lim })) + '</span>' +
      '<button class="bt y" data-a="shut">' + esc(t('cg_btn')) + '</button></div></div>';
    $('#app').append(d);
  }

  function tick() {
    var wb = document.querySelectorAll('[data-until]');
    for (var i = 0; i < wb.length; i++) {
      var left = Math.ceil((Number(wb[i].dataset.until) - Date.now()) / 1000);
      if (left > 0) wb[i].textContent = t('tk_wait', { n: left });
      else { wb[i].textContent = t('claim'); wb[i].classList.remove('c', 'wt'); wb[i].classList.add('y'); wb[i].removeAttribute('data-until'); }
    }
    var se = document.querySelector('[data-sev]');
    if (se) { if (Number(se.dataset.sev) > now()) se.textContent = sevLeft(Number(se.dataset.sev)); else sevDraw(); }
    var oe = $('#oexp');
    if (oe && G.order && G.order.end) {
      if (G.order.end - Date.now() > 0) oe.textContent = '⏰ ' + t('cr_left', { n: fmtLeft(G.order.end) });
      else { G.order = null; G.toast(t('cr_exp')); draw(true); loadMine(); } // 15 minutes over: the order is closed
    }
    var pt = document.querySelectorAll('[data-pt]');
    for (var j = 0; j < pt.length; j++) pt[j].textContent = hms(Number(pt[j].dataset.pt) - now());
    if (st && G.tab === 'pond' && $('.farm') && pondSig() !== G.sig) draw(true);
    refreshSheet();
  }
  function refreshHud() {
    var a = $('#hc'), b = $('#hf'), p = $('#hp');
    if (a) a.textContent = short(st.coins);
    if (p) p.textContent = short(st.pnd);
    if (b) b.textContent = fishIn() + ' / ' + CFG.maxFish;
    tick();
  }

  function draw(force) { draw0(force); afterDraw(); }
  function draw0(force) {
    clearInterval(G.t2);
    if (!st) return;
    var sig = pondSig();
    // the fish keep swimming: when only numbers changed, just update the numbers
    if (!force && G.tab === 'pond' && $('.farm') && sig === G.sig) {
      refreshHud();
      G.t2 = setInterval(tick, 1000);
      return;
    }
    // do not rebuild the Daily tasks while the Adsgram task card is on screen: a rebuilt card forgets the task the player is doing
    if (!force && G.tab === 'task' && G.tcat === 'daily' && !G.tsub && $('#view adsgram-task')) return;
    if (window.Pond) Pond.unmount();
    var view = { pond: pondV, fish: fishV, task: taskV, friends: friendsV, profile: profileV, event: eventV, sev: sevV }[G.tab];
    $('#view').innerHTML = view();
    if (G.tab !== 'pond') {
      if (G.tab === 'event') { if ($('#view [data-until]')) G.t2 = setInterval(tick, 1000); return; }
      if (G.tab === 'sev') { G.t2 = setInterval(tick, 1000); return; }
      if (G.tab === 'task' && ($('#view [data-until]') || $('#oexp'))) G.t2 = setInterval(tick, 1000); // countdown on "Wait 8s" buttons
      return;
    }
    G.sig = sig;
    refreshSheet();
    G.t2 = setInterval(tick, 1000);
  }

  var LOAD_HTML = document.getElementById('view').innerHTML; // loading screen from index.html

  // ---------- automatic ads ----------
  // 1) Adsgram init (interstitial): ONE time when the game is opened, from the 2nd opening on.
  // 2) Adexium interstitial: again and again, AD_GAP_SEC seconds after the previous ad ENDED.
  var AD_GAP_SEC = 40; // <- change this number to change the waiting time
  var autoRunning = false, startRunning = false;

  // true = nothing is in the way of an automatic ad
  function adFree() {
    var el = document.activeElement;
    var typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
    return !!st && CFG.adsOn !== false && G.tsub !== 'earn' && !document.hidden && !G.adBusy && !G.busy && !gm && !tour && !typing;
  }

  function openedBefore() {
    var n = 0, key = 'pm_opens_' + ((ME && ME.id) || 0);
    try { n = Number(localStorage.getItem(key)) || 0; localStorage.setItem(key, String(n + 1)); } catch (e) { /* blocked storage */ }
    // an account older than one day has surely opened the game before
    return n >= 1 || !!(ME && ME.joined && now() - Number(ME.joined) > 24 * 3600000);
  }

  function startAds() {
    Ads.lastEnd = Date.now();
    if (openedBefore() && CFG.adsOn !== false) {
      startRunning = true;
      setTimeout(function () {
        var done = function () { startRunning = false; Ads.lastEnd = Date.now(); };
        if (!adFree() || Ads.busy) return done();
        Ads.interstitial().then(done, done);
      }, 1200);
    }
    // the first automatic Adexium ad comes 15 seconds after opening, later ones AD_GAP_SEC after the previous ad
    if (!startRunning) Ads.lastEnd = Date.now() - (AD_GAP_SEC - 15) * 1000;
    setInterval(function () {
      if (autoRunning || startRunning || Ads.busy || !adFree()) return;
      if (Date.now() - Ads.lastEnd < AD_GAP_SEC * 1000) return;
      autoRunning = true;
      var done = function () { autoRunning = false; Ads.lastEnd = Date.now(); };
      Ads.autoAd(function () { return !Ads.busy && adFree(); }).then(done, done);
    }, 1000);
    // coming back to the game: do not show an ad at once, wait the full time again
    document.addEventListener('visibilitychange', function () { if (!document.hidden) Ads.lastEnd = Date.now(); });
  }

  async function boot() {
    if (!$('#view .load')) $('#view').innerHTML = LOAD_HTML;
    var ls = $('#view .load .ldls'); if (ls) ls.textContent = t('loading');
    if (!Api.hasTelegram()) return fatalOpenTelegram();
    try {
      await loginChecked();
    } catch (e) {
      if (e.code === 'no_telegram' || e.code === 'unauthorized') return fatalOpenTelegram(e.message);
      if (e.code === 'expired' || e.code === 'banned') return fatal(t('reopen'), e.message, '');
      if (e.code === 'multi') return fatal(t('multi_t'), t('multi_m'), '');
      return fatalRetry(e.message);
    }
    drawBar();
    draw(true);
    tourStart();
    if (!adsStarted) { adsStarted = true; startAds(); }
  }
  var adsStarted = false;

  // when the player comes back to the game, refresh from the server (other device, referrals...)
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (st && !G.busy && Date.now() - hiddenAt > 30000) {
      login().then(function () { draw(); }).catch(function () { /* keep playing with what we have */ });
    }
  });

  boot();
})();

// ask once for permission to send bot messages (needed for notifications)
try { var tw = Telegram.WebApp; if (tw.initDataUnsafe.user && !tw.initDataUnsafe.user.allows_write_to_pm) tw.requestWriteAccess(); } catch (e) {}
