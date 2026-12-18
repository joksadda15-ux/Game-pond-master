/* FILE PATH: /style.css  (put directly in the main page of repo: pond master (game repo), no folder) */
:root{--cream:#fbf6e9;--card:#e7efd6;--cardb:#d3e2b8;--ink:#1f3b12;--mute:#6f8a5a;--gold:#f0a30a;--g1:#7fd84a;--g2:#3f9a1f;--g3:#2a6e12;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);--hf:"Lilita One","Arial Rounded MT Bold","Trebuchet MS",sans-serif}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--cream:#16210f;--card:#223318;--cardb:#2e4521;--ink:#eaf5dc;--mute:#9bbd86}}
:root[data-theme="dark"]{--cream:#16210f;--card:#223318;--cardb:#2e4521;--ink:#eaf5dc;--mute:#9bbd86}
*{box-sizing:border-box}html,body{height:100%;margin:0}
body{background:#2a6e12;color:var(--ink);font-family:Nunito,"Segoe UI",system-ui,sans-serif;font-weight:800;display:flex;justify-content:center}
#app{width:100%;max-width:480px;height:100%;display:flex;flex-direction:column;position:relative;background:var(--cream)}
#view{flex:1;overflow-y:auto;position:relative}
#bar{display:flex;background:var(--cream);border-top:2px solid var(--cardb);padding:6px 4px 8px}
#bar button{flex:1;background:none;border:0;color:var(--mute);font:800 13px Nunito,sans-serif;display:flex;flex-direction:column;align-items:center;gap:1px;cursor:pointer;position:relative}
#bar b{font-size:27px;filter:grayscale(.9);opacity:.7}#bar button.on{color:var(--g3)}#bar button.on b{filter:none;opacity:1;transform:scale(1.15)}
#bar button.on::after{content:"";width:36px;height:5px;border-radius:5px;background:var(--g2);margin-top:2px}
.scene{position:absolute;inset:0;overflow:hidden;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='46' height='46'%3E%3Cpath d='M8 20l3-8 3 8M30 38l3-8 3 8' stroke='%2395dd55' stroke-width='2.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"),radial-gradient(circle at 50% 45%,#7ed03a,#62b82b 70%,#4aa01f)}
.d{position:absolute;pointer-events:none;overflow:visible;filter:drop-shadow(0 4px 3px #0003)}
.hud{position:absolute;left:10px;right:10px;top:10px;display:grid;grid-template-columns:1.5fr 1fr;gap:8px;z-index:5}
.pill{display:flex;align-items:center;gap:8px;background:#eef2dce8;border:2px solid #ffffffaa;border-radius:999px;padding:5px 12px 5px 6px;color:#3a4a28;box-shadow:0 3px 0 #0002}
.pill small{display:block;font-size:11px;color:#7d8f69;letter-spacing:.5px;line-height:1}.pill b{font-family:var(--hf);font-size:22px;font-weight:400;line-height:1.05}
.pill.n b{font-size:17px}.avs{width:44px;height:44px;border-radius:50%;background:radial-gradient(#7fe0ff,#1e8fd0);border:3px solid #fff;overflow:hidden;display:grid;place-items:center}.avs img{width:92%}
.cn{width:36px;height:36px;border-radius:50%;background:radial-gradient(#ffe27a,#f0a30a);border:3px solid #c77f00;box-shadow:inset 0 0 0 4px #ffd24d;flex:none}
.cbar{position:absolute;left:10px;right:10px;bottom:10px;display:flex;gap:10px;align-items:center;background:#eef2dcf0;border:3px solid #fff;border-radius:28px;padding:8px;box-shadow:0 5px 0 #0002;z-index:6;color:#3a4a28}
.cbar .inf{flex:none;text-align:center;padding:0 6px;line-height:1.1}.cbar .inf b{font-size:20px;display:block}.cbar .inf small{color:#7d8f69;font-size:12px}
.bt{border:0;border-radius:18px;font-family:var(--hf);font-weight:400;font-size:22px;color:#fff;padding:12px 18px;cursor:pointer;text-shadow:0 2px 0 #0005,0 0 4px #0006;background:linear-gradient(#8fe055,#4aa81f);box-shadow:0 5px 0 #2f7a12}
.bt:active{transform:translateY(4px);box-shadow:0 1px 0 #2f7a12}.bt[disabled]{filter:grayscale(.8);opacity:.6}
.bt.y{background:linear-gradient(#ffd45a,#f0a30a);box-shadow:0 5px 0 #b06f00}.bt.c{background:linear-gradient(#f7f2dd,#e2d6ae);color:#4a5d2a;text-shadow:none;box-shadow:0 4px 0 #b7aa7c}
.bt.sm{font-size:16px;padding:8px 14px;border-radius:14px}.bt.big{flex:1;font-size:26px;position:relative}.bt.big small{position:absolute;right:12px;top:4px;font:800 11px Nunito;opacity:.85;text-shadow:none}
.pg{min-height:100%;background:linear-gradient(#3fb0ff 0,#8fd3ff 150px,var(--cream) 300px)}
.hd{position:relative;text-align:center;padding:34px 16px 20px;overflow:hidden}
.hd h1{margin:0;font:400 38px var(--hf);color:#fff;-webkit-text-stroke:7px #1b4a9c;paint-order:stroke fill;letter-spacing:.5px}.hd p{margin:2px 0 0;font:800 17px Nunito;color:#fff;-webkit-text-stroke:4px #1b4a9c;paint-order:stroke fill}
.cl{position:absolute;background:#f4f9ff;border-radius:50px;opacity:.95}.c1{left:-16px;top:40px;width:130px;height:44px}.c2{right:-20px;top:70px;width:110px;height:36px}
.bd{padding:6px 14px 20px}
.cd{background:var(--card);border:2px solid var(--cardb);border-radius:24px;padding:12px;margin-bottom:12px;box-shadow:0 3px 0 #0000000d}
.cd.g{background:linear-gradient(#6fcf55,#2f8f2f);border-color:#2a7a2a;color:#fff}
.shop{display:flex;gap:12px;align-items:center}.tile{width:104px;height:112px;border-radius:20px;flex:none;display:grid;place-items:center}.tile img{width:90%;filter:brightness(1.08) saturate(1.1)}
.shop h3{margin:0 0 4px;font:800 22px Nunito}.tag{display:inline-block;background:#d5e8b6;color:#2d6b14;border-radius:999px;padding:3px 12px;font-size:14px}
.qty{display:flex;align-items:center;gap:8px;margin:8px 0}.qty button{width:34px;height:34px;border-radius:50%;border:0;background:#fff;font:800 20px Nunito;color:var(--ink);box-shadow:0 2px 0 #0002;cursor:pointer}.qty span{min-width:34px;text-align:center;background:var(--g2);color:#fff;border-radius:999px;padding:4px 10px}
.price{display:flex;align-items:center;gap:6px;color:var(--gold);font:400 24px var(--hf)}.price .cn{width:26px;height:26px;border-width:2px;box-shadow:inset 0 0 0 3px #ffd24d}
.lock .tile{background:#e3e3e3;font-size:50px;filter:grayscale(1)}.lock{opacity:.7}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:10px}.dy{text-align:center;border-radius:14px;background:#fff8;border:2px solid var(--cardb);padding:5px 0;font-size:12px}.dy.on{background:var(--g2);color:#fff;border-color:var(--g3)}.dy.l{background:#ffe9a8;border-color:#f3c75a}.dy b{display:block;font-size:15px;margin-top:2px}
.tk{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--cardb)}.tk:last-child{border:0}.ic{width:50px;height:50px;border-radius:14px;display:grid;place-items:center;font-size:28px;background:linear-gradient(#5fc0ff,#1e86d8);flex:none}.tk span{flex:1;line-height:1.2}.tk small{color:var(--gold);font-size:15px}
.promo{background:linear-gradient(#8a5cff,#4a22c0);color:#fff;border-color:#4a22c0}.promo input{flex:1;min-width:0;border:2px dashed #fff9;background:#0003;border-radius:18px;padding:12px;color:#fff;font:800 16px Nunito}.promo input::placeholder{color:#fff9}
.row{display:flex;gap:8px;align-items:center}.ghost{display:flex;justify-content:center;gap:6px;font-size:84px;line-height:1;padding:6px 0 0}.ghost img{height:96px;align-self:center}
.lnk{background:var(--card);border-radius:18px;padding:12px;word-break:break-all;margin:8px 0;border:2px solid var(--cardb)}
.st{display:flex;justify-content:space-between;padding:10px 4px;border-bottom:1px solid var(--cardb)}.big2{font:400 38px var(--hf);text-align:center}
.av2{width:110px;height:110px;margin:0 auto 6px;border-radius:50%;background:radial-gradient(#7fe0ff,#1e8fd0);border:5px solid #fff;display:grid;place-items:center;overflow:hidden;box-shadow:0 4px 0 #0002}.av2 img{width:92%}
.toast{position:absolute;left:50%;bottom:92px;transform:translateX(-50%);background:#000c;color:#fff;padding:9px 16px;border-radius:999px;z-index:30;white-space:nowrap}

/* ---- added for the online version ---- */
html{-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%}
body{-webkit-user-select:none;user-select:none;overscroll-behavior:none}
input{-webkit-user-select:text;user-select:text}
button,a.bt{touch-action:manipulation}
a.bt{display:inline-block;text-decoration:none;text-align:center}
.busy .bt{opacity:.75}
.fatal{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:30px;background:linear-gradient(#3fb0ff,#8fd3ff 40%,var(--cream) 70%)}
.fatal .big{font-size:74px;line-height:1}
.fatal h2{margin:0;font:400 30px var(--hf);color:#fff;-webkit-text-stroke:6px #1b4a9c;paint-order:stroke fill}
.fatal p{margin:0;max-width:300px;color:var(--ink)}
.load{position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:linear-gradient(#8fdcff,#2aa9f0 38%,#0b63b8);color:#fff}
#app:has(.load) #bar{display:none}
.load h1{margin:0;text-align:center;font:400 60px/.95 var(--hf);color:#fff;-webkit-text-stroke:9px #0b3f7a;paint-order:stroke fill}
.load h1 em{display:block;font-style:normal;color:#ffd045}
.lpond{width:180px;height:180px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(#bff0ff,#35b6ee 65%,#1784cf);border:8px solid #fff;box-shadow:0 0 0 8px #ffffff40,0 12px 24px #0004}
.lpond img{width:72%;animation:lswim 1.6s ease-in-out infinite alternate}
@keyframes lswim{from{transform:translate(-10px,6px) rotate(-8deg)}to{transform:translate(10px,-6px) rotate(8deg)}}
.lbar{width:70%;height:22px;padding:3px;border-radius:20px;background:#0b3f7a;border:2px solid #fff}
.lbar b{display:block;height:100%;border-radius:20px;background:linear-gradient(#ffe27a,#f5a817);animation:lfill 14s cubic-bezier(.1,.7,.2,1) forwards}
@keyframes lfill{from{width:6%}to{width:94%}}
.load span{font:400 22px var(--hf)}
.load small{font-size:13px;opacity:0;animation:lshow .5s 7s forwards}
@keyframes lshow{to{opacity:.9}}
.bb{position:absolute;bottom:-40px;left:12%;width:18px;height:18px;border-radius:50%;border:2px solid #fff9;background:#fff3;animation:lrise 6s linear infinite}
.bb:nth-child(2){left:30%;width:10px;height:10px;animation-delay:-2s}.bb:nth-child(3){left:58%;width:26px;height:26px;animation-delay:-4s}.bb:nth-child(4){left:76%;animation-delay:-1s}.bb:nth-child(5){left:90%;width:12px;height:12px;animation-delay:-3s}
@keyframes lrise{to{transform:translateY(-110vh)}}
@media (prefers-reduced-motion:reduce){.bb,.lpond img{animation:none}}
/* ---- new full-screen pond ---- */
.scene{background:#2a6e12}
.pw .layer,.pw .full{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.pw .layer{overflow:hidden}
.pw .lcv{mix-blend-mode:screen;opacity:.75}
.pw .touch{pointer-events:auto;touch-action:none}
.pw .pf{position:absolute;left:0;top:0;will-change:transform;filter:saturate(.92) brightness(.95) drop-shadow(0 0 3px #03496a55)}
.pw .pf img{width:100%;display:block;-webkit-user-drag:none;pointer-events:none}
.pw .pfs{position:absolute;left:0;top:0;border-radius:50%;background:radial-gradient(#00263a99,#00263a00 70%);filter:blur(2px);will-change:transform}
.pw .wd{animation:wsway 4.2s ease-in-out infinite alternate;transform-box:view-box}
@keyframes wsway{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.pw .lp{animation:lbob 5s ease-in-out infinite alternate}
@keyframes lbob{from{transform:translate(0,0) rotate(-2deg)}to{transform:translate(3px,2px) rotate(2deg)}}
.hud{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:center;z-index:5;pointer-events:none}
.hud>*{pointer-events:auto}
.hud .me{flex:1;min-width:0}
.hud2{position:absolute;left:10px;right:10px;top:70px;display:flex;gap:8px;z-index:5;pointer-events:none}
.hud2 .pill{flex:1;min-width:0}
.rb{width:50px;height:50px;border-radius:50%;border:2px solid #ffffffaa;background:#eef2dce8;color:#3a4a28;display:grid;place-items:center;position:relative;box-shadow:0 3px 0 #0002;cursor:pointer;padding:0}
.rb small{position:absolute;bottom:3px;font:800 9px Nunito;color:#5d7a44;line-height:1}
.rb svg{margin-top:-5px}.rb:active{transform:translateY(2px)}
.pill.me small{white-space:nowrap}
.empty{position:absolute;top:46%;left:0;right:0;text-align:center;font:400 22px var(--hf);color:#fff;text-shadow:0 2px 4px #000a;z-index:4;pointer-events:none}
.cbar{gap:8px}.cbar .fd{flex:none;width:64px;height:62px;border-radius:20px;border:2px solid #fff;background:linear-gradient(#fff3d0,#f0cf86);box-shadow:0 4px 0 #b89242;display:flex;flex-direction:column;align-items:center;justify-content:center;font:400 13px var(--hf);color:#6a4410;cursor:pointer;padding:0}
.cbar .fd svg{width:30px;height:30px}.cbar .fd:active{transform:translateY(3px);box-shadow:0 1px 0 #b89242}
.modal{position:absolute;inset:0;background:#0008;z-index:40;display:flex;align-items:flex-end}
.sheet{width:100%;background:var(--cream);border-radius:26px 26px 0 0;padding:16px 16px 24px}
.sheet h3{margin:0 0 10px;font:400 26px var(--hf);color:var(--ink)}
.lg{display:flex;align-items:center;gap:12px;width:100%;border:2px solid var(--cardb);background:var(--card);border-radius:18px;padding:12px;margin-bottom:8px;font:800 18px Nunito;color:var(--ink);cursor:pointer}
.lg b{width:38px;height:38px;border-radius:50%;background:var(--g2);color:#fff;display:grid;place-items:center;font:400 15px var(--hf)}
.lg.on{border-color:var(--g2);background:#d8efc0}
.dep .lab{font-size:13px;color:var(--mute);margin:8px 0 3px}
.dep .cp{display:flex;gap:8px;align-items:center;background:#fff8;border:2px solid var(--cardb);border-radius:14px;padding:6px 6px 6px 10px}
.dep .cp span{flex:1;word-break:break-all;font-size:14px}
.dep .warn{margin-top:8px;font-size:13px;color:#b0541a}
.pw{position:absolute;inset:0;overflow:hidden;touch-action:none}

/* ---- two-currency update ---- */
.hud2 .pill.n{padding:4px 8px 4px 5px;gap:5px}.hud2 .pill.n b{font-size:16px}.hud2 .pill.n small{font-size:9px}
.cn.pn{background:radial-gradient(#b8f5ff,#19a8d8);border-color:#0a7aa5;box-shadow:inset 0 0 0 4px #6fdcff}
.cd.pg2{background:linear-gradient(#4fb8e8,#1e72b8);border-color:#1a5f9a}
.seg{display:flex;gap:6px;background:var(--card);border:2px solid var(--cardb);border-radius:999px;padding:4px;margin-bottom:12px}
.seg button{flex:1;border:0;border-radius:999px;padding:10px;background:none;font:400 18px var(--hf);color:var(--mute);cursor:pointer}
.seg button.on{background:var(--g2);color:#fff;box-shadow:0 3px 0 var(--g3)}
.usd{color:var(--mute);font-size:15px;margin-top:6px}
.tile.ft{position:relative;width:90px;height:96px}.tile.ft svg{width:58px;height:58px}.tile.ft em{position:absolute;right:6px;bottom:4px;font-style:normal;font-size:26px}
.adr{margin-top:8px;border-top:1px dashed var(--cardb);padding-top:8px}
.sheet{max-height:82%;display:flex;flex-direction:column}
.chips{display:flex;gap:6px;margin-bottom:6px}
.chip{flex:1;position:relative;border:3px solid transparent;border-radius:16px;background:var(--c);padding:6px 0 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:0;font-family:Nunito;color:#3a4a28}
.chip em{font-style:normal;font-size:24px;line-height:1.1}.chip b{font-size:15px}.chip.zero{opacity:.45}.chip.on{border-color:var(--g2);box-shadow:0 3px 0 var(--g3)}
.fhint{font-size:13px;color:var(--mute);margin:2px 2px 8px}.fhint a{color:#1b6fd0;text-decoration:underline;cursor:pointer}
.flist{overflow-y:auto;flex:1;min-height:0}
.fr{display:flex;align-items:center;gap:10px;background:var(--card);border:2px solid var(--cardb);border-radius:18px;padding:6px 10px 6px 6px;margin-bottom:6px}
.fr small{display:block;color:var(--mute);font-size:13px}.tile.s{width:56px;height:52px;border-radius:14px}
.inp{flex:1;width:100%;min-width:0;border:2px solid var(--cardb);background:#fff9;border-radius:14px;padding:11px;color:var(--ink);font:800 15px Nunito}
.cd.warn{background:#fff1d6;border-color:#f0c070;color:#9a5a10;font-size:14px;font-weight:700}

/* ================= bright pond scene (same look as the design) ================= */
.scene{background:#3f9a1f;overflow:hidden;container-type:size;display:flex;flex-direction:column}
.scene .sp{position:relative;flex:none;width:100%;height:100cqh;min-height:150cqw;background:url(ui-scene2.jpg) top center/100% 100% no-repeat;container-type:inline-size;z-index:1}
.sp .pw{position:absolute;inset:0}
.sp .hit{position:absolute;top:1.46%;width:9%;height:4.9%;background:none;border:0;padding:0;cursor:pointer;z-index:6;-webkit-tap-highlight-color:transparent}
.sp .gear{left:78.6%}.sp .tgb{left:89.4%}
.hud3{position:absolute;left:6%;right:6.4%;top:7.6%;height:11.5cqw;display:flex;gap:2.4cqw;z-index:5}
.hud3 .hp:last-child{flex-grow:1.2}
.hud3 .hp{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:2.2cqw;padding:0 2.4cqw;border-radius:6cqw;border:.8cqw solid #e6c986;background:linear-gradient(#fffbee,#f8e9c3);box-shadow:0 .9cqw 0 #00000026,inset 0 0 0 .6cqw #fffa}
.hud3 .hp img{height:58%;width:auto;flex:none;filter:drop-shadow(0 .5cqw 0 #0002)}
.hud3 .hp span{min-width:0;line-height:1}
.hud3 .hp b{display:block;font:400 5.6cqw var(--hf);color:#5b3a10;white-space:nowrap;line-height:1.05}
.hud3 .hp small{display:block;text-transform:capitalize;letter-spacing:0;overflow:hidden;text-overflow:ellipsis;font:800 3cqw Nunito,sans-serif;color:#9b7a35;white-space:nowrap;margin-top:.3cqw}
.sp .empty{top:50%}
.cb{position:absolute;left:6%;right:6.4%;bottom:2.2cqw;height:17cqw;display:flex;align-items:center;gap:2cqw;padding:1.8cqw 2.4cqw;border-radius:7cqw;border:.9cqw solid #e6c986;background:linear-gradient(#fffbee,#f9ebc8);box-shadow:0 1cqw 0 #0002,inset 0 0 0 .7cqw #fffa;z-index:6}
.cb .fdb{flex:none;background:none;border:0;padding:0 1cqw;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:.4cqw;border-right:.5cqw solid #e6d3a3;padding-right:3cqw}
.cb .fdb img{height:9.5cqw;width:auto}
.cb .fdb span{font:400 5.2cqw var(--hf);color:#7a4a12}
.cb .hg{flex:none;text-align:center;min-width:15cqw;line-height:1}
.cb .hg b{display:block;font:400 8cqw var(--hf);color:#5b3a10}.cb .hg small{font:800 3.8cqw Nunito;color:#9b7a35}
.cb .col{flex:1;min-width:0;height:100%;border:0;border-radius:5.2cqw;cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:0 3.6cqw;background:linear-gradient(#ffd75a,#f5a817 70%,#ea930b);box-shadow:0 1cqw 0 #c06f05,inset 0 .6cqw 0 #fff7;color:#fff}
.cb .col span{font:400 8.4cqw var(--hf);text-shadow:0 .6cqw 0 #b25f0a,0 0 1.2cqw #b25f0a;-webkit-text-stroke:.5cqw #c26f0a;paint-order:stroke fill}
.cb .col em{display:flex;align-items:center;gap:1cqw;font-style:normal}.cb .col em img{height:6.4cqw;width:auto}
.cb .col em i{font:400 5cqw var(--hf);font-style:normal;color:#fff;text-shadow:0 .5cqw 0 #b25f0a}
.pw .pf{filter:saturate(1.08) brightness(1.06) drop-shadow(0 0 2px #0a5a9a66)}
.pw .pfs{background:radial-gradient(#0b4f8a55,#0b4f8a00 70%)}
/* wooden menu bar */
#bar{background:repeating-linear-gradient(90deg,#00000000 0,#00000000 calc(20% - 2px),#4b2a0f calc(20% - 2px),#4b2a0f 20%),linear-gradient(#9a6431,#7a4a22 55%,#5f3817);border-top:3px solid #3d220b;padding:5px 4px 6px;gap:0;box-shadow:inset 0 3px 0 #c58a4a66}
#bar button{color:#fff;font:400 15px var(--hf);text-shadow:0 2px 0 #3a1f08,0 0 4px #3a1f08;-webkit-text-stroke:.6px #3a1f08;padding:4px 0 3px;margin:0 3px;border-radius:14px;gap:0}
#bar .ni{position:relative;display:flex;align-items:center;justify-content:center;height:42px}
#bar .ni img{height:40px;width:auto;max-width:56px;object-fit:contain;filter:drop-shadow(0 2px 0 #0005);transition:transform .15s}
#bar button.on{background:linear-gradient(#49b0ff,#1b78d6);box-shadow:inset 0 0 0 2px #9bd6ff,0 2px 0 #0b3f7a;color:#fff}
#bar button.on .ni img{transform:scale(1.12)}
#bar button.on::after{display:none}
#bar .bdg{position:absolute;top:-4px;right:calc(50% - 32px);min-width:20px;height:20px;border-radius:10px;background:#ef3030;border:2px solid #fff;color:#fff;font:400 12px/16px var(--hf);text-align:center;padding:0 4px;box-sizing:border-box;-webkit-text-stroke:0;text-shadow:none}

/* ================= Tasks page: create card, 4 categories, task rows ================= */
.mk{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;border-radius:24px;padding:12px 14px;margin-bottom:12px;cursor:pointer;color:#fff;background:linear-gradient(#ffb23f,#f
