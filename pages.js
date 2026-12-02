

const BASE_STYLE = `
<style>
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
  :root{
    --base:#05080A; --panel:rgba(11,22,17,.82); --panel2:rgba(16,30,23,.92); --line:#1E3B2C;
    --edge:#39FF88; --edge2:#7CFFC4; --edge-dim:#0F5A34; --online:#39FF88; --warn:#FFD166; --danger:#FF3B5C;
    --ink:#E8FFF1; --ink-dim:#5F9C7C;
    --glow1:rgba(57,255,136,.16); --glow2:rgba(124,255,196,.10); --glow3:rgba(255,209,102,.08);
    --ease:cubic-bezier(.4,0,.2,1);
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{
    margin:0;color:var(--ink);font-family:'JetBrains Mono',monospace;-webkit-font-smoothing:antialiased;
    background:
      radial-gradient(900px 480px at 12% -8%, rgba(57,255,136,.10), transparent 60%),
      radial-gradient(700px 420px at 100% 0%, rgba(124,255,196,.06), transparent 55%),
      linear-gradient(rgba(57,255,136,.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(57,255,136,.05) 1px, transparent 1px),
      var(--base);
    background-size:auto,auto,38px 38px,38px 38px;
    background-attachment:fixed;
    min-height:100vh;
    position:relative;
  }
  body::before{
    content:'';position:fixed;inset:0;z-index:2000;pointer-events:none;
    background:repeating-linear-gradient(0deg, rgba(0,0,0,.14) 0px, rgba(0,0,0,.14) 1px, transparent 1px, transparent 3px);
    opacity:.4;mix-blend-mode:overlay;
  }
  body::after{
    content:'';position:fixed;inset:0;z-index:1999;pointer-events:none;
    box-shadow:inset 0 0 14vw 3vw rgba(0,0,0,.75);
  }
  .bg-orb{position:fixed;border-radius:50%;filter:blur(60px);pointer-events:none;z-index:0;opacity:.75}
  .bg-orb.o1{width:420px;height:420px;top:-140px;right:-100px;background:radial-gradient(circle,var(--glow1),transparent 70%);animation:orbFloat 14s ease-in-out infinite}
  .bg-orb.o2{width:360px;height:360px;bottom:-120px;left:-80px;background:radial-gradient(circle,var(--glow2),transparent 70%);animation:orbFloat 18s ease-in-out infinite reverse}
  .bg-orb.o3{width:260px;height:260px;top:40%;left:50%;background:radial-gradient(circle,var(--glow3),transparent 70%);animation:orbFloat 22s ease-in-out infinite}
  @keyframes orbFloat{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(24px,-18px) scale(1.08)}66%{transform:translate(-18px,20px) scale(.95)}}
  @media (prefers-reduced-motion: reduce){ .bg-orb{animation:none} #bgRain{display:none} }
  ::selection{background:rgba(57,255,136,.35);color:#02110A}
  .mono{font-family:'JetBrains Mono',monospace}
  .display{font-family:'Sora',sans-serif}
  .brand-mark{display:flex;align-items:center;gap:10px}
  .brand-mark .dot{width:10px;height:10px;border-radius:50%;background:var(--edge);box-shadow:0 0 16px 3px rgba(57,255,136,.75);animation:blipPulse 1.8s ease-in-out infinite}
  @keyframes blipPulse{0%,100%{opacity:1}50%{opacity:.45}}
  .brand-mark h1{font-family:'Sora',sans-serif;font-weight:800;font-size:22px;letter-spacing:.02em;margin:0;background:linear-gradient(135deg,var(--ink) 30%,var(--edge2));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;text-shadow:0 0 22px rgba(57,255,136,.25)}
  .brand-mark h1::before{content:'root@';font-family:'JetBrains Mono',monospace;font-weight:500;font-size:13px;color:var(--ink-dim);-webkit-text-fill-color:var(--ink-dim);margin-left:6px;letter-spacing:0}
  .brand-line{height:6px;width:100%;background:
    linear-gradient(135deg, var(--edge) 25%, transparent 25%) -3px 0,
    linear-gradient(225deg, var(--edge) 25%, transparent 25%) -3px 0;
    background-size:12px 12px; background-repeat:repeat-x; opacity:.8;
    box-shadow:0 2px 16px -2px rgba(57,255,136,.55)}
  a{color:inherit}
  input,select,textarea{
    background:var(--panel2); border:1px solid var(--line); color:var(--ink);
    border-radius:6px; padding:10px 12px; font-family:'JetBrains Mono',monospace; font-size:13px; width:100%;
    transition:border-color .15s var(--ease), box-shadow .15s var(--ease), background .15s var(--ease);
  }
  input:hover,select:hover,textarea:hover{border-color:#2c5943}
  input:focus,select:focus,textarea:focus{outline:none;border-color:var(--edge);box-shadow:0 0 0 3px rgba(57,255,136,.14),0 0 14px rgba(57,255,136,.18);background:rgba(57,255,136,.04)}
  input::placeholder,textarea::placeholder{color:rgba(95,156,124,.55)}
  label{font-size:11px;color:var(--ink-dim);text-transform:uppercase;letter-spacing:.08em;font-family:'JetBrains Mono',monospace;display:block;margin-bottom:6px}
  button{cursor:pointer;font-family:'JetBrains Mono',monospace;border:none}
  .btn-primary{
    position:relative;overflow:hidden;
    background:linear-gradient(135deg,var(--edge2),var(--edge));color:#02150C;font-weight:700;letter-spacing:.03em;
    border-radius:6px;padding:10px 18px;font-size:13px;transition:filter .15s var(--ease), transform .1s var(--ease), box-shadow .15s var(--ease);
    box-shadow:0 0 0 1px rgba(57,255,136,.35), 0 4px 18px -4px rgba(57,255,136,.55);
    text-transform:uppercase;
  }
  .btn-primary::before{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;
    background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);
    transition:left .55s var(--ease)}
  .btn-primary:hover::before{left:130%}
  .btn-primary:hover{filter:brightness(1.1);transform:translateY(-1px);box-shadow:0 0 0 1px rgba(57,255,136,.5), 0 8px 24px -6px rgba(57,255,136,.7)}
  .btn-primary:active{transform:translateY(0)}
  .btn-primary:disabled{opacity:.5;cursor:default;transform:none;box-shadow:none}
  .btn-ghost{position:relative;overflow:hidden;background:rgba(57,255,136,.05);border:1px solid var(--line);color:var(--ink-dim);border-radius:6px;padding:7px 12px;font-size:12px;font-family:'JetBrains Mono',monospace;transition:all .15s var(--ease)}
  .btn-ghost:hover{color:var(--edge);border-color:var(--edge);background:rgba(57,255,136,.1);box-shadow:0 0 12px rgba(57,255,136,.15);transform:translateY(-1px)}
  .btn-ghost:active{transform:translateY(0)}
  .btn-ghost.danger:hover{color:var(--danger);border-color:var(--danger);background:rgba(255,59,92,.1);box-shadow:0 0 12px rgba(255,59,92,.18)}
  .btn-ghost.online-btn:hover{color:var(--online);border-color:var(--online);background:rgba(57,255,136,.1)}
  .card{
    background:linear-gradient(180deg,var(--panel),var(--panel2));border:1px solid var(--line);border-radius:10px;
    box-shadow:0 1px 0 rgba(57,255,136,.04) inset, 0 10px 34px -18px rgba(0,0,0,.8), 0 0 0 1px rgba(57,255,136,.03);
    backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);position:relative;
    transition:border-color .2s var(--ease), box-shadow .25s var(--ease), transform .2s var(--ease);
  }
  .card::before{content:'';position:absolute;inset:-1px;border-radius:11px;padding:1px;z-index:-1;opacity:0;
    background:conic-gradient(from var(--ang,0deg),var(--edge),transparent 25%,transparent 75%,var(--edge2));
    -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
    -webkit-mask-composite:xor;mask-composite:exclude;
    transition:opacity .3s var(--ease);animation:spinAng 6s linear infinite}
  .card:hover::before{opacity:.55}
  @keyframes spinAng{to{--ang:360deg}}
  @property --ang{syntax:'<angle>';inherits:false;initial-value:0deg}
  table{width:100%;border-collapse:collapse;font-size:12.5px;font-family:'JetBrains Mono',monospace}
  th{text-align:right;color:var(--ink-dim);font-size:10.5px;text-transform:uppercase;letter-spacing:.08em;padding:10px 8px;border-bottom:1px solid var(--line);font-family:'JetBrains Mono',monospace}
  td{padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:middle}
  tbody tr{transition:background .15s var(--ease), box-shadow .15s var(--ease)}
  tbody tr:nth-child(even){background:rgba(57,255,136,.015)}
  tbody tr:hover{background:rgba(57,255,136,.06);box-shadow:inset 3px 0 0 var(--edge)}
  .tabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin-bottom:20px;flex-wrap:wrap;font-family:'JetBrains Mono',monospace;position:relative}
  .tab{padding:10px 16px;font-size:12.5px;color:var(--ink-dim);border-bottom:2px solid transparent;cursor:pointer;transition:color .15s var(--ease), border-color .15s var(--ease), background .15s var(--ease);text-transform:uppercase;letter-spacing:.04em;border-radius:6px 6px 0 0}
  .tab::before{content:'> ';opacity:0;transition:opacity .15s var(--ease)}
  .tab:hover{color:var(--ink);background:rgba(57,255,136,.05)}
  .tab.active{color:var(--edge);border-bottom-color:var(--edge);text-shadow:0 0 10px rgba(57,255,136,.5);background:rgba(57,255,136,.08)}
  .tab.active::before{opacity:1}
  .pill{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:4px;font-size:10.5px;font-family:'JetBrains Mono',monospace;border:1px solid transparent;letter-spacing:.04em;text-transform:uppercase}
  .pill::before{content:'';width:6px;height:6px;border-radius:50%;background:currentColor;box-shadow:0 0 6px currentColor}
  .pill.on{background:rgba(57,255,136,.12);color:var(--online);border-color:rgba(57,255,136,.3);box-shadow:0 0 8px rgba(57,255,136,.2)}
  .pill.on::before{animation:blipPulse 1.8s ease-in-out infinite}
  .pill.off{background:rgba(255,59,92,.12);color:var(--danger);border-color:rgba(255,59,92,.3)}
  .modal-bg{
    position:fixed;inset:0;background:rgba(2,6,4,.78);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);
    display:flex;align-items:center;justify-content:center;padding:16px;z-index:50;
    animation:fadeIn .15s var(--ease);
  }
  .modal-bg .card{animation:pop .18s var(--ease)}
  .stat{
    background:linear-gradient(180deg,var(--panel),var(--panel2));border:1px solid var(--line);border-radius:10px;padding:16px 16px 16px 18px;
    position:relative;overflow:hidden;transition:transform .18s var(--ease), border-color .18s var(--ease), box-shadow .18s var(--ease);
    font-family:'JetBrains Mono',monospace;
  }
  .stat::before{content:'';position:absolute;top:0;bottom:0;right:0;width:3px;background:linear-gradient(180deg,var(--edge2),var(--edge));box-shadow:0 0 10px rgba(57,255,136,.5)}
  .stat::after{content:'';position:absolute;top:-40%;left:-20%;width:60%;height:180%;background:linear-gradient(120deg,transparent,rgba(255,255,255,.06),transparent);transform:rotate(8deg);pointer-events:none}
  .stat:hover{transform:translateY(-3px) scale(1.01);border-color:var(--edge-dim);box-shadow:0 12px 30px -14px rgba(57,255,136,.45)}
  .stat .stat-icon{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;margin-bottom:10px;
    background:rgba(57,255,136,.1);border:1px solid rgba(57,255,136,.25);color:var(--edge);box-shadow:0 0 10px rgba(57,255,136,.15)}
  .stat .stat-icon svg{width:16px;height:16px}
  .stat .num{font-family:'Sora',sans-serif;font-weight:800;font-size:26px;text-shadow:0 0 16px rgba(57,255,136,.25)}
  .stat .lbl{color:var(--ink-dim);font-size:11px;margin-top:4px;text-transform:uppercase;letter-spacing:.06em}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes pop{from{opacity:0;transform:scale(.97) translateY(4px)}to{opacity:1;transform:scale(1) translateY(0)}}
  #reqUsageBar{position:relative;overflow:hidden;box-shadow:0 0 12px rgba(57,255,136,.5)}
  #reqUsageBar::after{content:'';position:absolute;inset:0;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.22) 0 10px,transparent 10px 20px);background-size:28px 28px;animation:barStripe 1.4s linear infinite}
  @keyframes barStripe{from{background-position:0 0}to{background-position:28px 0}}
  ::-webkit-scrollbar{width:8px;height:8px}
  ::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:var(--line);border-radius:8px}
  ::-webkit-scrollbar-thumb:hover{background:var(--edge-dim)}
  #bgRain{position:fixed;inset:0;z-index:0;opacity:.14;pointer-events:none}
  #bgRain + *{position:relative;z-index:1}
  body > div{position:relative;z-index:1}

  .chart-card{padding:16px;margin-bottom:24px}
  .chart-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px}
  .chart-legend{display:flex;gap:14px;font-size:11px;color:var(--ink-dim);flex-wrap:wrap}
  .chart-legend .lg{display:inline-flex;align-items:center;gap:5px}
  .chart-legend .sw{width:10px;height:10px;border-radius:2px;display:inline-block}
  .traffic-chart{width:100%;height:150px;display:block}
  .traffic-chart .gridline{stroke:rgba(57,255,136,.08);stroke-width:1}
  .traffic-chart .axis-label{fill:var(--ink-dim);font-size:9px;font-family:'JetBrains Mono',monospace}
  .traffic-chart .area{fill:url(#chartGrad);opacity:.35}
  .traffic-chart .line{fill:none;stroke:var(--edge);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;filter:drop-shadow(0 0 5px rgba(57,255,136,.6))}
  .traffic-chart .dot{fill:#02150C;stroke:var(--edge);stroke-width:2}
  .traffic-chart .dot-glow{fill:rgba(57,255,136,.35)}
  .chart-tip{
    position:absolute;pointer-events:none;background:rgba(2,10,6,.92);border:1px solid var(--edge-dim);
    border-radius:6px;padding:6px 9px;font-size:11px;color:var(--ink);white-space:nowrap;
    box-shadow:0 4px 16px rgba(0,0,0,.5), 0 0 10px rgba(57,255,136,.15);display:none;z-index:5;
  }
  .chart-tip .t{color:var(--ink-dim);font-size:10px;margin-bottom:2px}
  .chart-wrap{position:relative}

  .stat .spark{position:absolute;left:10px;bottom:10px;opacity:.5}
  .stat .trend{font-size:10px;margin-top:6px;display:inline-flex;align-items:center;gap:3px}
  .stat .trend.up{color:var(--online)} .stat .trend.down{color:var(--danger)}
  .ring-stat{display:flex;align-items:center;gap:12px}
  .ring-stat svg{transform:rotate(-90deg)}
  .ring-stat .ring-bg{stroke:var(--line);fill:none}
  .ring-stat .ring-fg{stroke:var(--edge);fill:none;stroke-linecap:round;transition:stroke-dashoffset .8s var(--ease);filter:drop-shadow(0 0 4px rgba(57,255,136,.5))}
  .ring-stat .ring-val{font-family:'Sora',sans-serif;font-weight:800;font-size:15px;fill:var(--ink)}
  @keyframes numPop{0%{transform:scale(.6);opacity:0}60%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}
  .num.pop{animation:numPop .45s var(--ease)}

  .cfg-name{font-weight:700;color:var(--ink)}
  .cfg-usage-bar{height:3px;background:var(--line);border-radius:2px;margin-top:5px;overflow:hidden;min-width:70px}
  .cfg-usage-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--edge),var(--edge2));border-radius:2px;transition:width .6s var(--ease);box-shadow:0 0 6px rgba(57,255,136,.6)}
  .cfg-usage-bar i.hot{background:linear-gradient(90deg,var(--warn),#ff9f43)}
  .cfg-usage-bar i.over{background:var(--danger)}
  .row-actions{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}
  .flag-badge{font-size:14px;margin-inline-end:4px}

  #toastWrap{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:3000;display:flex;flex-direction:column;gap:8px;align-items:center}
  .toast{
    background:rgba(4,14,9,.94);border:1px solid var(--edge-dim);color:var(--ink);border-radius:8px;
    padding:10px 18px;font-size:12.5px;font-family:'JetBrains Mono',monospace;box-shadow:0 8px 30px rgba(0,0,0,.6),0 0 14px rgba(57,255,136,.18);
    animation:toastIn .25s var(--ease);display:flex;align-items:center;gap:8px;max-width:90vw;
  }
  .toast.ok{border-color:rgba(57,255,136,.5);color:var(--edge)}
  .toast.err{border-color:rgba(255,59,92,.5);color:var(--danger)}
  .toast .t-ic{font-size:14px}
  @keyframes toastIn{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
  .toast.hide{transition:opacity .3s,transform .3s;opacity:0;transform:translateY(8px)}

  #qrBox{display:flex;justify-content:center;padding:10px;background:#fff;border-radius:10px;margin:10px 0}
  #qrBox svg,#qrBox canvas,#qrBox img{display:block}

  .toolbar{display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;justify-content:space-between;align-items:center}
  .search-wrap{position:relative;flex:1;max-width:280px}
  .search-wrap input{padding-right:34px}
  .search-wrap .s-ic{position:absolute;right:10px;top:50%;transform:translateY(-50%);color:var(--ink-dim);font-size:13px;pointer-events:none}

  .hdr-meta{display:flex;gap:16px;align-items:center;font-size:11px;color:var(--ink-dim)}
  .hdr-meta .live-dot{width:7px;height:7px;border-radius:50%;background:var(--online);box-shadow:0 0 8px var(--online);display:inline-block;animation:blipPulse 1.8s ease-in-out infinite;margin-inline-end:4px}

  .skeleton{background:linear-gradient(90deg,rgba(57,255,136,.05) 25%,rgba(57,255,136,.14) 50%,rgba(57,255,136,.05) 75%);background-size:200% 100%;animation:skel 1.1s infinite;border-radius:6px;height:38px}
  @keyframes skel{from{background-position:200% 0}to{background-position:-200% 0}}

  @media (max-width:640px){
    .stat .num{font-size:21px}
    .row-actions{justify-content:flex-start}
  }
</style>
<canvas id="bgRain"></canvas>
<script src="/qr.min.js"></script>
<script>
(function(){
  var c = document.getElementById('bgRain');
  if(!c || !c.getContext) return;
  var ctx = c.getContext('2d');
  var glyphs = 'アイウエオカキクケコサシスセソ01アルゴリズムORBIT0123456789$#%&';
  var fontSize = 15, cols, drops;
  var running = false;
  function resize(){
    c.width = window.innerWidth; c.height = window.innerHeight;
    cols = Math.floor(c.width / fontSize);
    drops = new Array(cols).fill(0).map(function(){ return Math.random()*-50; });
  }
  window.addEventListener('resize', resize);
  resize();
  function frame(){
    if(document.hidden){ running = false; return; } // وقتی تب مخفیه، CPU هدر نده
    ctx.fillStyle = 'rgba(5,8,10,0.12)';
    ctx.fillRect(0,0,c.width,c.height);
    ctx.fillStyle = '#39FF88';
    ctx.font = fontSize+'px monospace';
    for(var i=0;i<drops.length;i++){
      var ch = glyphs[Math.floor(Math.random()*glyphs.length)];
      ctx.fillText(ch, i*fontSize, drops[i]*fontSize);
      if(drops[i]*fontSize > c.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce){
    setInterval(function(){ if(!running && !document.hidden){ running = true; frame(); } }, 55);
    document.addEventListener('visibilitychange', function(){ if(!document.hidden){ running = true; } });
  }
})();
</script>
`;

export function loginPage() {
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Orbit — ورود</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Share+Tech+Mono&family=Vazirmatn:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>
  :root{
    --bg: #04070a; --panel: rgba(9, 20, 18, 0.72); --panel-edge: rgba(124,255,158,0.28);
    --hud: #7CFF9E; --hud-dim: #3d7a56; --hud-amber: #FFB020; --hud-red: #FF4438;
    --text-dim: #6f9585;
  }
  *{box-sizing:border-box; margin:0; padding:0;}
  html,body{height:100%;}
  body{
    background: radial-gradient(ellipse at 50% 40%, #071410 0%, #030604 60%, #000000 100%);
    color: var(--hud); font-family: 'Vazirmatn', sans-serif; overflow:hidden; height:100vh; position:relative;
    -webkit-font-smoothing:antialiased;
  }
  .mono{ font-family:'Share Tech Mono', monospace; direction:ltr; }
  .grid-bg{
    position:fixed; inset:0;
    background-image: linear-gradient(rgba(124,255,158,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(124,255,158,0.055) 1px, transparent 1px);
    background-size: 42px 42px;
    -webkit-mask-image: radial-gradient(ellipse at 50% 45%, black 0%, transparent 72%);
    mask-image: radial-gradient(ellipse at 50% 45%, black 0%, transparent 72%);
    animation: gridDrift 18s linear infinite; z-index:0;
  }
  @keyframes gridDrift{ from{background-position:0 0;} to{background-position:42px 42px;} }
  .scanlines{ position:fixed; inset:0; z-index:5; pointer-events:none;
    background: repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 3px); opacity:0.35; }
  .vignette{ position:fixed; inset:0; z-index:4; pointer-events:none; box-shadow: inset 0 0 18vw 4vw rgba(0,0,0,0.85); }
  #boot{ position:fixed; inset:0; z-index:50; background:#000; display:flex; align-items:center; justify-content:center; transition: opacity .8s ease, visibility .8s ease; }
  #boot.hidden{ opacity:0; visibility:hidden; }
  #bootLog{ direction:ltr; text-align:left; color:var(--hud); font-size:13px; line-height:1.9; width:min(520px, 86vw); letter-spacing:.5px; }
  #bootLog div{ opacity:0; animation: bootIn .15s forwards; white-space:pre-wrap; }
  #bootLog .warn{ color: var(--hud-amber); }
  @keyframes bootIn{ to{opacity:1;} }
  .cursor{ display:inline-block; width:8px; height:14px; background:var(--hud); animation: blink .8s steps(1) infinite; vertical-align:-2px; }
  @keyframes blink{ 50%{ opacity:0; } }
  .hud-topbar{ position:fixed; top:0; left:0; right:0; z-index:10; display:flex; justify-content:space-between; align-items:center;
    padding:16px 28px; font-family:'Share Tech Mono', monospace; font-size:12px; color:var(--hud); letter-spacing:1px; direction:ltr;
    opacity:0; animation: fadeIn 1s ease forwards 2.6s; }
  .topbar-group{ display:flex; gap:22px; align-items:center; }
  .status-dot{ width:7px; height:7px; border-radius:50%; background:var(--hud); display:inline-block; box-shadow:0 0 6px var(--hud); animation:pulse 2s infinite; margin-left:6px;}
  @keyframes pulse{ 50%{opacity:.35;} }
  .divider-v{ width:1px; height:14px; background:var(--panel-edge); }
  .hud-side{ position:fixed; top:90px; bottom:70px; width:64px; z-index:10; display:flex; flex-direction:column; justify-content:space-between;
    font-family:'Share Tech Mono', monospace; font-size:10px; color:var(--hud-dim); direction:ltr; opacity:0; animation: fadeIn 1s ease forwards 3s; }
  .hud-side.left{ left:22px; align-items:flex-start; }
  .hud-side.right{ right:22px; align-items:flex-end; }
  .tape-label{ writing-mode:vertical-rl; letter-spacing:3px; color:var(--hud); font-size:10px; opacity:.8; }
  .tape-ticks{ display:flex; flex-direction:column; gap:10px; }
  .tape-ticks span{ opacity:.55; }
  .tape-ticks span.hi{ color:var(--hud); opacity:1; font-weight:bold; }
  .cockpit-center{ position:fixed; inset:0; z-index:8; display:flex; align-items:center; justify-content:center; }
  .reticle-wrap{ position:relative; width:min(430px, 90vw); display:flex; align-items:center; justify-content:center; }
  .reticle-svg{ position:absolute; width:120%; height:auto; aspect-ratio:1/1; top:50%; left:50%; transform:translate(-50%,-50%); opacity:0; z-index:1; pointer-events:none; }
  .reticle-svg.show{ animation: reticleIn 1.1s ease forwards 1.9s; }
  @keyframes reticleIn{ 0%{ opacity:0; transform:translate(-50%,-50%) scale(1.6); } 60%{ opacity:1; } 100%{ opacity:.9; transform:translate(-50%,-50%) scale(1); } }
  .ring-outer{ animation: spin 26s linear infinite; transform-origin:center; }
  .ring-mid{ animation: spin 18s linear infinite reverse; transform-origin:center; }
  .ring-ticks{ animation: spin 40s linear infinite; transform-origin:center; }
  @keyframes spin{ to{ transform:rotate(360deg); } }
  .glass-panel{ position:relative; z-index:2; width:100%;
    background: linear-gradient(155deg, var(--panel), rgba(4,10,9,0.85)); border:1px solid var(--panel-edge); border-radius:6px;
    padding:30px 30px 26px; backdrop-filter: blur(6px);
    box-shadow: 0 0 0 1px rgba(0,0,0,0.4), 0 0 40px rgba(124,255,158,0.08), inset 0 0 40px rgba(124,255,158,0.03);
    opacity:0; transform: translateY(10px); animation: panelIn .9s ease forwards 2.7s; }
  @keyframes panelIn{ to{ opacity:1; transform:translateY(0); } }
  .corner-bracket{ position:absolute; width:16px; height:16px; border-color:var(--hud); opacity:.9; }
  .corner-bracket.tl{ top:-1px; left:-1px; border-top:2px solid; border-left:2px solid; }
  .corner-bracket.tr{ top:-1px; right:-1px; border-top:2px solid; border-right:2px solid; }
  .corner-bracket.bl{ bottom:-1px; left:-1px; border-bottom:2px solid; border-left:2px solid; }
  .corner-bracket.br{ bottom:-1px; right:-1px; border-bottom:2px solid; border-right:2px solid; }
  .panel-eyebrow{ font-family:'Share Tech Mono', monospace; direction:ltr; text-align:center; font-size:10.5px; letter-spacing:4px; color:var(--hud-dim); margin-bottom:6px; }
  .panel-title{ font-family:'Orbitron', sans-serif; font-weight:900; text-align:center; font-size:22px; letter-spacing:1px; color:var(--hud); margin-bottom:4px; text-shadow:0 0 12px rgba(124,255,158,0.5); }
  .panel-sub{ text-align:center; font-size:11.5px; color:var(--text-dim); margin-bottom:22px; font-family:'Share Tech Mono',monospace; direction:ltr; letter-spacing:1px; }
  .field{ margin-bottom:16px; position:relative; }
  .field label{ display:block; font-size:12px; color:var(--hud-dim); margin-bottom:6px; letter-spacing:.5px; display:flex; justify-content:space-between; align-items:center; }
  .field label .tag{ font-family:'Share Tech Mono',monospace; direction:ltr; font-size:9.5px; opacity:.7; }
  .field input{ width:100%; background: rgba(124,255,158,0.04); border:1px solid var(--panel-edge); color:var(--hud); padding:11px 14px;
    font-family:'Share Tech Mono', monospace; font-size:13px; border-radius:3px; outline:none; direction:ltr; text-align:left; letter-spacing:1px;
    transition: border-color .2s, box-shadow .2s, background .2s; }
  .field input::placeholder{ color:rgba(124,255,158,0.25); letter-spacing:1px;}
  .field input:focus{ border-color: var(--hud); background: rgba(124,255,158,0.08); box-shadow: 0 0 14px rgba(124,255,158,0.25); }
  .auth-btn{ width:100%; position:relative; overflow:hidden; background:transparent; border:1px solid var(--hud); color:var(--hud);
    font-family:'Orbitron', sans-serif; font-weight:700; letter-spacing:3px; font-size:13px; padding:13px 0; cursor:pointer; border-radius:3px;
    transition: color .25s, background .25s; }
  .auth-btn:hover{ background: rgba(124,255,158,0.1); }
  .auth-btn:active{ transform:translateY(1px); }
  .auth-btn .sweep{ position:absolute; top:0; bottom:0; left:-40%; width:40%; background: linear-gradient(90deg, transparent, rgba(124,255,158,0.35), transparent); transform: skewX(-20deg); }
  .auth-btn.scanning .sweep{ animation: sweepMove 1.1s linear infinite; }
  @keyframes sweepMove{ from{ left:-40%; } to{ left:120%; } }
  .status-line{ margin-top:16px; text-align:center; font-size:10.5px; font-family:'Share Tech Mono', monospace; direction:ltr; letter-spacing:1px; color:var(--hud-dim); transition: color .3s; }
  .status-line.warn{ color: var(--hud-amber); }
  .status-line.ok{ color: var(--hud); text-shadow:0 0 8px rgba(124,255,158,0.6); }
  .radar-widget{ position:fixed; bottom:24px; left:26px; z-index:10; width:96px; height:96px; opacity:0; animation: fadeIn 1s ease forwards 3.1s; }
  .radar-widget .ring{ position:absolute; inset:0; border-radius:50%; border:1px solid rgba(124,255,158,0.25); }
  .radar-widget .ring2{ inset:16px; }
  .radar-widget .ring3{ inset:32px; }
  .radar-sweep{ position:absolute; inset:0; border-radius:50%; overflow:hidden; }
  .radar-sweep::before{ content:""; position:absolute; inset:0; background: conic-gradient(from 0deg, rgba(124,255,158,0.55), transparent 32%); animation: spin 2.6s linear infinite; }
  .radar-label{ position:absolute; bottom:-18px; left:50%; transform:translateX(-50%); font-family:'Share Tech Mono', monospace; font-size:9px; color:var(--hud-dim); letter-spacing:2px; direction:ltr; }
  .hud-bottom{ position:fixed; bottom:0; left:0; right:0; z-index:10; display:flex; justify-content:space-between; align-items:center;
    padding:14px 28px; font-family:'Share Tech Mono', monospace; font-size:11px; color:var(--hud-dim); letter-spacing:1px; direction:ltr;
    opacity:0; animation: fadeIn 1s ease forwards 3.2s; }
  @keyframes fadeIn{ to{ opacity:1; } }
  @media (max-width: 640px){
    .hud-side{ display:none; } .hud-topbar{ font-size:10px; padding:12px 14px; } .topbar-group{ gap:12px; }
    .hud-bottom{ font-size:9.5px; padding:10px 14px; } .radar-widget{ width:64px; height:64px; left:14px; bottom:14px; }
  }
  @media (prefers-reduced-motion: reduce){ *{ animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; } }
  input:focus-visible, .auth-btn:focus-visible{ outline:2px solid var(--hud-amber); outline-offset:2px; }
</style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="scanlines"></div>
  <div class="vignette"></div>

  <div id="boot"><div id="bootLog" class="mono"></div></div>

  <div class="hud-topbar">
    <div class="topbar-group">
      <span><span class="status-dot"></span>SYS NOMINAL</span>
      <div class="divider-v"></div>
      <span id="clockReadout">00:00:00Z</span>
    </div>
    <div class="topbar-group">
      <span>PANEL: <span style="color:#fff">ORBIT</span></span>
      <div class="divider-v"></div>
      <span>SEC LEVEL: <span style="color:var(--hud-amber)">ALPHA</span></span>
    </div>
  </div>

  <div class="hud-side left">
    <div class="tape-label">THREAT&nbsp;ASSESSMENT</div>
    <div class="tape-ticks" id="threatTicks"></div>
  </div>
  <div class="hud-side right">
    <div class="tape-label" style="writing-mode:vertical-lr;">LINK&nbsp;INTEGRITY</div>
    <div class="tape-ticks" id="linkTicks" style="align-items:flex-end;"></div>
  </div>

  <main class="cockpit-center">
    <div class="reticle-wrap">
      <svg class="reticle-svg" id="reticleSvg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <g class="ring-ticks" stroke="#7CFF9E" stroke-width="1" opacity="0.5"><circle cx="200" cy="200" r="188" fill="none" stroke-dasharray="2 8"/></g>
        <g class="ring-outer" stroke="#7CFF9E" fill="none">
          <circle cx="200" cy="200" r="168" stroke-width="1" opacity="0.55"/>
          <line x1="200" y1="14" x2="200" y2="40" stroke-width="2"/>
          <line x1="200" y1="360" x2="200" y2="386" stroke-width="2"/>
          <line x1="14" y1="200" x2="40" y2="200" stroke-width="2"/>
          <line x1="360" y1="200" x2="386" y2="200" stroke-width="2"/>
        </g>
        <g class="ring-mid" stroke="#7CFF9E" fill="none" opacity="0.7">
          <path d="M 200 60 A 140 140 0 0 1 320 130" stroke-width="2"/>
          <path d="M 320 270 A 140 140 0 0 1 200 340" stroke-width="2"/>
          <path d="M 80 270 A 140 140 0 0 1 80 130" stroke-width="2"/>
        </g>
        <g stroke="#FFB020" stroke-width="1.5" opacity="0.85">
          <line x1="200" y1="180" x2="200" y2="220"/>
          <line x1="180" y1="200" x2="220" y2="200"/>
        </g>
      </svg>

      <div class="glass-panel">
        <span class="corner-bracket tl"></span><span class="corner-bracket tr"></span>
        <span class="corner-bracket bl"></span><span class="corner-bracket br"></span>

        <div class="panel-eyebrow">RESTRICTED // AUTHORIZED PERSONNEL ONLY</div>
        <div class="panel-title">ورود مدیر</div>
        <div class="panel-sub">ORBIT ADMIN ACCESS TERMINAL</div>

        <div class="field">
          <label>نام کاربری <span class="tag">USER ID</span></label>
          <input type="text" id="u" placeholder="callsign..." autocomplete="username">
        </div>
        <div class="field">
          <label>رمز عبور <span class="tag">ACCESS CODE</span></label>
          <input type="password" id="p" placeholder="••••••••••" autocomplete="current-password">
        </div>

        <button type="button" class="auth-btn" id="authBtn" onclick="doLogin()">
          <span class="sweep"></span>
          <span id="btnLabel">شناسایی و ورود</span>
        </button>

        <div class="status-line mono" id="statusLine">STATUS: STANDING BY FOR INPUT</div>
      </div>
    </div>
  </main>

  <div class="radar-widget">
    <div class="ring"></div><div class="ring ring2"></div><div class="ring ring3"></div>
    <div class="radar-sweep"></div>
    <div class="radar-label">RADAR</div>
  </div>

  <div class="hud-bottom">
    <span id="altReadoutWrap">ALT <span id="altReadout">31,240</span> FT</span>
    <span>LINK: ORBIT-PANEL</span>
    <span>SEC: TLS</span>
  </div>

<script>
  const bootLines = [
    ["> INITIALIZING AVIONICS SUITE ...", "ok"],
    ["> LOADING SECURE KERNEL ................. [OK]", "ok"],
    ["> CANOPY HUD LINK ........................ [OK]", "ok"],
    ["> IFF TRANSPONDER ........................ [OK]", "ok"],
    ["> RADAR ARRAY ............................ [OK]", "ok"],
    ["> ENCRYPTION HANDSHAKE ................... [WARN: MANUAL AUTH REQUIRED]", "warn"],
    ["> AWAITING ADMIN CREDENTIALS ............. [STANDBY]", "warn"],
  ];
  const bootLog = document.getElementById('bootLog');
  let delay = 150;
  bootLines.forEach(line=>{
    const div = document.createElement('div');
    div.className = line[1];
    div.style.animationDelay = delay+'ms';
    div.textContent = line[0];
    bootLog.appendChild(div);
    delay += 260;
  });
  const cursorDiv = document.createElement('div');
  cursorDiv.style.animationDelay = delay+'ms';
  cursorDiv.innerHTML = '<span class="cursor"></span>';
  bootLog.appendChild(cursorDiv);
  setTimeout(()=>{
    document.getElementById('boot').classList.add('hidden');
    document.getElementById('reticleSvg').classList.add('show');
  }, delay+500);

  function updateClock(){
    const now = new Date();
    const hh = String(now.getUTCHours()).padStart(2,'0');
    const mm = String(now.getUTCMinutes()).padStart(2,'0');
    const ss = String(now.getUTCSeconds()).padStart(2,'0');
    document.getElementById('clockReadout').textContent = hh+':'+mm+':'+ss+'Z';
  }
  updateClock(); setInterval(updateClock, 1000);

  setInterval(()=>{
    const base = 31240;
    const flutter = Math.floor(Math.random()*40)-20;
    document.getElementById('altReadout').textContent = (base+flutter).toLocaleString('en-US');
  }, 1400);

  function buildTicks(id, count, hiIndex){
    const el = document.getElementById(id);
    for(let i=0;i<count;i++){
      const span = document.createElement('span');
      const val = (count-i)*10;
      span.textContent = val.toString().padStart(3,'0');
      if(i===hiIndex) span.classList.add('hi');
      el.appendChild(span);
    }
  }
  buildTicks('threatTicks', 8, 3);
  buildTicks('linkTicks', 8, 5);

  const authBtn = document.getElementById('authBtn');
  const btnLabel = document.getElementById('btnLabel');
  const statusLine = document.getElementById('statusLine');

  async function doLogin(){
    const u = document.getElementById('u').value;
    const p = document.getElementById('p').value;
    if(!u || !p){
      statusLine.textContent = 'STATUS: MISSING FIELD — INPUT REQUIRED';
      statusLine.className = 'status-line mono warn';
      return;
    }
    authBtn.classList.add('scanning');
    authBtn.disabled = true;
    btnLabel.textContent = 'در حال شناسایی...';
    statusLine.textContent = 'STATUS: SCANNING CREDENTIALS ...';
    statusLine.className = 'status-line mono warn';
    try{
      const res = await fetch('/api/login', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({username:u, password:p})
      });
      const data = await res.json();
      authBtn.classList.remove('scanning');
      if(!res.ok){
        authBtn.disabled = false;
        btnLabel.textContent = 'شناسایی و ورود';
        statusLine.textContent = 'STATUS: ACCESS DENIED — ' + (data.detail || 'خطا');
        statusLine.className = 'status-line mono warn';
        statusLine.style.color = 'var(--hud-red)';
        return;
      }
      btnLabel.textContent = 'دسترسی تایید شد';
      statusLine.textContent = 'STATUS: ACCESS GRANTED — WELCOME, ' + u.toUpperCase();
      statusLine.className = 'status-line mono ok';
      document.querySelector('.glass-panel').style.boxShadow =
        '0 0 0 1px rgba(0,0,0,0.4), 0 0 60px rgba(124,255,158,0.35), inset 0 0 50px rgba(124,255,158,0.08)';
      setTimeout(()=>{ location.href='/console'; }, 500);
    }catch(e){
      authBtn.classList.remove('scanning');
      authBtn.disabled = false;
      btnLabel.textContent = 'شناسایی و ورود';
      statusLine.textContent = 'STATUS: LINK FAILURE — NETWORK ERROR';
      statusLine.className = 'status-line mono warn';
      statusLine.style.color = 'var(--hud-red)';
    }
  }
  document.getElementById('p').addEventListener('keydown', e=>{ if(e.key==='Enter') doLogin(); });
</script>
</body>
</html>`;
}

export function dashboardPage() {
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Orbit — پنل مدیریت</title>
${BASE_STYLE}
</head>
<body>
<div class="bg-orb o1" aria-hidden="true"></div>
<div class="bg-orb o2" aria-hidden="true"></div>
<div class="bg-orb o3" aria-hidden="true"></div>
<div id="toastWrap"></div>
<div style="max-width:1080px;margin:0 auto;padding:24px 16px 60px;animation:fadeIn .25s var(--ease)">
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
    <div class="brand-mark"><span class="dot"></span><h1>Orbit</h1></div>
    <div style="display:flex;align-items:center;gap:12px">
      <div class="hdr-meta mono" dir="ltr">
        <span><span class="live-dot"></span><span id="hdrUptime">—</span></span>
        <span id="hdrClock">--:--:--</span>
      </div>
      <button class="btn-ghost" onclick="logout()">خروج</button>
    </div>
  </div>
  <div class="brand-line" style="border-radius:3px;margin-bottom:24px"></div>

  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:24px" id="stats"></div>

  <div class="card chart-card">
    <div class="chart-head">
      <label style="margin:0">ترافیک ۲۴ ساعت اخیر (هر ساعت)</label>
      <div class="chart-legend">
        <span class="lg"><span class="sw" style="background:var(--edge)"></span> حجم عبوری</span>
        <span class="lg" id="chartPeak"></span>
      </div>
    </div>
    <div class="chart-wrap">
      <svg class="traffic-chart" id="trafficChart" viewBox="0 0 800 150" preserveAspectRatio="none" aria-hidden="true"></svg>
      <div class="chart-tip" id="chartTip"></div>
    </div>
  </div>

  <div class="card" style="margin-bottom:24px;padding:16px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <label style="margin:0">شمارنده‌ی مصرف درخواست امروز (سقف مرجع، قابل تغییر)</label>
      <span id="reqUsageText" class="mono" style="font-size:12px;color:var(--ink-dim)"></span>
    </div>
    <div style="background:var(--line);border-radius:6px;height:10px;overflow:hidden">
      <div id="reqUsageBar" style="height:100%;width:0%;background:var(--online);transition:width .3s"></div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px">
      <div id="reqUsageHistory" class="mono" style="font-size:11px;color:var(--ink-dim)"></div>
      <div style="display:flex;gap:6px;align-items:center">
        <label style="margin:0;font-size:11px">سقف روزانه</label>
        <input id="reqLimitInput" type="number" style="width:110px" value="100000">
        <button class="btn-ghost" onclick="saveRequestLimit()">ذخیره</button>
      </div>
    </div>
  </div>

  <div class="tabs">
    <div class="tab active" data-tab="configs">⧉ کانفیگ‌ها</div>
    <div class="tab" data-tab="logs">☰ لاگ اتصال‌ها</div>
    <div class="tab" data-tab="ext">◈ ربات تلگرام</div>
    <div class="tab" data-tab="backup">⇅ بکاپ و بازیابی</div>
  </div>

  <div id="tab-configs">
    <div id="configLoadError" style="display:none;background:#3a1a1a;color:#ff8a8a;border:1px solid #5a2a2a;border-radius:8px;padding:10px 14px;margin-bottom:12px;font-size:13px"></div>
    <div class="toolbar">
      <div class="search-wrap">
        <input id="cfgSearch" type="search" placeholder="جستجوی کانفیگ…" oninput="renderConfigRows()">
        <span class="s-ic">⌕</span>
      </div>
      <button class="btn-primary" onclick="openConfigModal()">+ کانفیگ جدید</button>
    </div>
    <div class="card" style="overflow:auto">
      <table>
        <thead><tr>
          <th>نام</th><th>وضعیت</th><th>آنلاین</th><th>مصرف</th><th>انقضا</th><th>عملیات</th>
        </tr></thead>
        <tbody id="configRows"><tr><td colspan="6"><div class="skeleton"></div></td></tr></tbody>
      </table>
    </div>
  </div>

  <div id="tab-logs" style="display:none">
    <div style="margin-bottom:12px;display:flex;gap:8px;align-items:center">
      <label style="margin:0">فیلتر کانفیگ:</label>
      <select id="logFilter" style="width:220px" onchange="loadLogs()"><option value="">همه</option></select>
    </div>
    <div class="card" style="overflow:auto">
      <table>
        <thead><tr><th>زمان</th><th>کانفیگ</th><th>IP</th><th>مقصد</th><th>حجم</th></tr></thead>
        <tbody id="logRows"></tbody>
      </table>
    </div>
  </div>

  <div id="tab-ext" style="display:none">
    <div class="card" style="padding:20px;margin-bottom:16px">
      <div style="margin-bottom:14px"><label>توکن ربات (از BotFather)</label><input id="extToken" placeholder="123456:ABC-..."></div>
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">
        <input type="checkbox" id="extEnabled" style="width:auto">
        <label style="margin:0">ربات فعال باشد</label>
      </div>
      <button class="btn-primary" onclick="saveExtSettings()">ذخیره و اتصال Webhook</button>
      <div id="extStatus" class="mono" style="margin-top:14px;font-size:12px;color:var(--ink-dim)"></div>
    </div>
    <div class="card" style="padding:20px;margin-bottom:16px">
      <label>افزودن ادمین (آی‌دی عددی تلگرام)</label>
      <div style="display:flex;gap:8px">
        <input id="newAdminId">
        <button class="btn-ghost" onclick="addExtAdmin()">افزودن</button>
      </div>
      <div id="adminList" style="margin-top:12px"></div>
    </div>
    <div class="card" style="padding:20px;margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <label style="margin:0">ارسال پیام همگانی</label>
        <select id="broadcastTarget" style="width:170px">
          <option value="all">همه‌ی اعضا</option>
          <option value="admins">فقط ادمین‌ها</option>
        </select>
      </div>
      <textarea id="broadcastText" rows="4" placeholder="متن پیام..." style="width:100%;resize:vertical;background:var(--panel2);border:1px solid var(--line);color:var(--ink);border-radius:9px;padding:10px 12px;font-family:'Inter',sans-serif;font-size:14px"></textarea>
      <div style="display:flex;justify-content:flex-end;margin-top:10px">
        <button class="btn-primary" id="broadcastBtn" onclick="sendBroadcast()">ارسال</button>
      </div>
      <div id="broadcastStatus" class="mono" style="font-size:12px;color:var(--ink-dim);margin-top:8px"></div>
    </div>
    <div class="card" style="padding:20px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <label style="margin:0" id="memberCount"></label>
        <button class="btn-ghost" onclick="loadExtMembers()">بروزرسانی</button>
      </div>
      <div style="overflow-x:auto">
        <table>
          <thead><tr><th>نام</th><th>یوزرنیم</th><th>آی‌دی</th><th>آخرین بازدید</th><th></th></tr></thead>
          <tbody id="memberRows"></tbody>
        </table>
      </div>
    </div>
  </div>

  <div id="dmModal" class="modal-bg" style="display:none">
    <div class="card" style="width:100%;max-width:380px;padding:20px">
      <label>پیام به <span id="dmTargetLabel" class="mono"></span></label>
      <textarea id="dmText" rows="4" style="width:100%;resize:vertical;background:var(--panel2);border:1px solid var(--line);color:var(--ink);border-radius:9px;padding:10px 12px;font-family:'Inter',sans-serif;font-size:14px"></textarea>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
        <button class="btn-ghost" onclick="closeDmModal()">انصراف</button>
        <button class="btn-primary" onclick="sendDm()">ارسال</button>
      </div>
      <div id="dmStatus" class="mono" style="font-size:12px;color:var(--ink-dim);margin-top:8px"></div>
    </div>
  </div>

  <div id="tab-backup" style="display:none">
    <div class="card" style="padding:20px;margin-bottom:16px">
      <div style="margin-bottom:10px;color:var(--ink-dim);font-size:13px">یک فایل JSON شامل همه‌ی کانفیگ‌ها، مصرف، تنظیمات ربات و لاگ‌ها دانلود می‌کند.</div>
      <button class="btn-primary" onclick="location.href='/api/backup'">دانلود بکاپ</button>
    </div>
    <div class="card" style="padding:20px">
      <div style="margin-bottom:10px"><label>فایل بکاپ</label><input type="file" id="restoreFile" accept="application/json"></div>
      <div style="display:flex;gap:16px;align-items:center;margin-bottom:14px">
        <label style="margin:0"><input type="radio" name="mode" value="replace" checked style="width:auto"> جایگزینی کامل</label>
        <label style="margin:0"><input type="radio" name="mode" value="merge" style="width:auto"> ادغام</label>
      </div>
      <button class="btn-primary" onclick="doRestore()">بازیابی</button>
      <div id="restoreStatus" class="mono" style="margin-top:12px;font-size:12px"></div>
    </div>
  </div>
</div>

<div id="configModalBg" class="modal-bg" style="display:none">
  <div class="card" style="padding:24px;width:100%;max-width:420px;max-height:90vh;overflow:auto">
    <h3 class="display" id="modalTitle" style="margin:0 0 16px">کانفیگ جدید</h3>
    <input type="hidden" id="cfgId">
    <div style="margin-bottom:12px"><label>نام</label><input id="cfgName"></div>
    <div style="margin-bottom:12px"><label>مسیر اتصال</label>
      <div style="display:flex;gap:8px">
        <input id="cfgWsPath" dir="ltr">
        <button type="button" class="btn-ghost" onclick="genWsPath()">مسیر جدید</button>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">
      <div><label>محدودیت ترافیک (GB, 0=بی‌نهایت)</label><input id="cfgTraffic" type="number" value="0"></div>
      <div><label>انقضا (روز, 0=بدون انقضا)</label><input id="cfgExpires" type="number" value="0"></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">
      <div><label>محدودیت IP هم‌زمان (0=بی‌نهایت)</label><input id="cfgIpLimit" type="number" value="0"></div>
      <div><label>پورت</label><input id="cfgPort" type="number" value="443"></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">
      <div><label>Fingerprint</label>
        <select id="cfgFp">
          <option value="chrome">chrome</option><option value="firefox">firefox</option>
          <option value="safari">safari</option><option value="ios">ios</option>
          <option value="android">android</option><option value="edge">edge</option>
        </select>
      </div>
      <div><label>ALPN</label><input id="cfgAlpn" value="http/1.1"></div>
    </div>
    <div style="margin-bottom:12px">
      <label>پروکسی‌های خروجی (SOCKS5 یا HTTP — اختیاری، هر خط یکی)</label>
      <textarea id="cfgOutbounds" dir="ltr" rows="3" placeholder="socks5://user:pass@1.2.3.4:1080" style="background:var(--base);border:1px solid var(--line);color:var(--ink);border-radius:8px;padding:10px 12px;font-family:'JetBrains Mono',monospace;font-size:13px;width:100%;resize:vertical"></textarea>
      <div style="display:flex;justify-content:flex-end;margin-top:6px">
        <button type="button" class="btn-ghost" onclick="openOutboundPicker()">انتخاب از لیست</button>
      </div>
      <div style="font-size:11px;color:var(--ink-dim);margin-top:4px">اگر پر شود، هر اتصال خروجی این کانفیگ به‌طور تصادفی از یکی از این پروکسی‌ها رد می‌شود (چرخشی)؛ خالی بگذارید برای اتصال مستقیم.</div>
    </div>
    <div style="margin-bottom:6px">
      <label>آی‌پی‌های تمیز (اختیاری)</label>
      <textarea id="cfgAddrs" dir="ltr" rows="3" placeholder="104.16.1.1
clean.example.com" style="background:var(--base);border:1px solid var(--line);color:var(--ink);border-radius:8px;padding:10px 12px;font-family:'JetBrains Mono',monospace;font-size:13px;width:100%;resize:vertical"></textarea>
      <div style="font-size:11px;color:var(--ink-dim);margin-top:4px">هر خط یک IP یا دامنه؛ برای هرکدام یک لینک جدا ساخته می‌شود (آدرس اتصال عوض می‌شود، host/SNI همان دامنه‌ی ورکر می‌ماند). خالی بگذارید تا از دامنه‌ی ورکر استفاده شود.</div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:6px">
        <button type="button" class="btn-ghost" onclick="testAddrs()" id="testIpsBtn">تست آی‌پی‌ها</button>
        <button type="button" class="btn-ghost" onclick="openAddrPicker()">انتخاب آی‌پی تمیز از لیست</button>
      </div>
      <div id="addrsTestResult" class="mono" style="font-size:11px;margin-top:6px;display:flex;flex-direction:column;gap:3px"></div>
      <div id="autoRotateSummary" class="mono" style="font-size:11px;color:var(--edge);margin-top:6px"></div>
      <input type="hidden" id="cfgIpOperator" value="all">
      <input type="hidden" id="cfgIpCount" value="20">
      <input type="hidden" id="cfgAutoRotate" value="0">
      <input type="hidden" id="cfgRotateMinutes" value="0">
    </div>
    <div style="margin-bottom:6px">
      <label>مسدودسازی (اختیاری — این کانفیگ نتواند به این آدرس‌ها وصل شود)</label>
      <textarea id="cfgBlocklist" dir="ltr" rows="3" placeholder="example.com
1.2.3.0/24
5.6.7.8" style="background:var(--base);border:1px solid var(--line);color:var(--ink);border-radius:8px;padding:10px 12px;font-family:'JetBrains Mono',monospace;font-size:13px;width:100%;resize:vertical"></textarea>
      <div style="font-size:11px;color:var(--ink-dim);margin-top:4px">هر خط یک دامنه (زیردامنه‌هایش هم مسدود می‌شود)، یک آی‌پی، یا یک رنج CIDR. اتصال به این‌ها با همین کانفیگ رد می‌شود.</div>
    </div>
    <div style="margin-bottom:6px">
      <label>لوکیشن (برای برچسب‌زدن روی اسم لینک‌ها — اختیاری)</label>
      <select id="cfgLocation" style="width:100%"></select>
      <div style="font-size:11px;color:var(--ink-dim);margin-top:4px">این فقط اسم/پرچمِ نمایشی روی لینک‌هاست؛ با انتخاب از «انتخاب از لیست» به‌طور خودکار با کشورِ پروکسی‌های انتخاب‌شده هماهنگ می‌شود.</div>
    </div>
    <div style="display:flex;gap:10px;margin-top:18px">
      <button class="btn-primary" style="flex:1" onclick="saveConfig()">ذخیره</button>
      <button class="btn-ghost" style="flex:1" onclick="closeConfigModal()">انصراف</button>
    </div>
  </div>
</div>

<div id="linkModalBg" class="modal-bg" style="display:none">
  <div class="card" style="padding:24px;width:100%;max-width:460px;max-height:90vh;overflow:auto">
    <h3 class="display" style="margin:0 0 6px">لینک اتصال</h3>
    <div id="linkCount" class="mono" style="font-size:11px;color:var(--ink-dim);margin-bottom:8px"></div>
    <textarea id="linkText" readonly style="width:100%;height:120px;background:var(--base);border:1px solid var(--line);border-radius:8px;color:var(--ink);padding:10px;font-family:'JetBrains Mono',monospace;font-size:12px"></textarea>
    <div id="qrBox"></div>
    <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
      <button class="btn-primary" style="flex:1" onclick="copyLink()">کپی</button>
      <button class="btn-ghost" style="flex:1" onclick="downloadLinkTxt()">دانلود txt</button>
      <button class="btn-ghost" style="flex:1" onclick="document.getElementById('linkModalBg').style.display='none'">بستن</button>
    </div>
  </div>
</div>

<div id="outboundPickerBg" class="modal-bg" style="display:none">
  <div class="card" style="padding:24px;width:100%;max-width:420px;max-height:85vh;overflow:auto">
    <h3 class="display" style="margin:0 0 16px">انتخاب پروکسی از لیست</h3>
    <div style="margin-bottom:14px">
      <label>آدرس لیست پروکسی (یک فایل متنی، هر خط یک پروکسی — می‌تواند شامل {country} باشد)</label>
      <div style="display:flex;gap:8px">
        <input id="outboundListUrl" dir="ltr" placeholder="https://.../{country}.txt" style="flex:1">
        <button type="button" class="btn-ghost" onclick="saveOutboundListUrl()">ذخیره</button>
      </div>
    </div>
    <div style="margin-bottom:14px">
      <label>لوکیشن</label>
      <select id="outboundPickerCountry" onchange="fetchOutboundList()" style="width:100%"></select>
    </div>
    <div style="display:flex;gap:8px;align-items:flex-end;justify-content:space-between;margin-bottom:10px">
      <button type="button" class="btn-primary" onclick="fetchOutboundList()" id="fetchOutboundListBtn">دریافت لیست</button>
      <div style="display:flex;gap:8px;align-items:flex-end">
        <div>
          <label style="font-size:11px">تعداد</label>
          <input id="outboundPickCount" type="number" min="1" value="20" style="width:80px">
        </div>
        <button type="button" class="btn-ghost" onclick="pickRandomOutbounds()">انتخاب تصادفی و اضافه‌کردن</button>
      </div>
    </div>
    <div id="outboundListStatus" class="mono" style="font-size:12px;color:var(--ink-dim);margin-bottom:8px"></div>
    <div id="outboundListRows" style="display:flex;flex-direction:column;gap:6px"></div>
    <div style="display:flex;gap:10px;margin-top:18px">
      <button class="btn-ghost" style="flex:1" onclick="closeOutboundPicker()">بستن</button>
    </div>
  </div>
</div>

<div id="addrPickerBg" class="modal-bg" style="display:none">
  <div class="card" style="padding:24px;width:100%;max-width:420px;max-height:85vh;overflow:auto">
    <h3 class="display" style="margin:0 0 16px">انتخاب آی‌پی تمیز از لیست</h3>
    <div style="border-top:1px solid var(--line);padding-top:14px;margin-bottom:14px">
      <label>اسکن خودکار (بدون نیاز به لینک/سرور خارجی)</label>
      <div class="hint" style="font-size:11px;color:var(--ink-dim);margin-bottom:6px">
        این تکنیک فقط وقتی واقعاً جواب می‌ده که دامنه پشتِ Cloudflare (ابر نارنجی) باشه. اگه دامنه مستقیم روی Vercel بدون Cloudflare هست، حالت «Vercel» رو امتحان کن ولی احتمال پیدا کردن نتیجه خیلی کمتره (فقط ۲ آدرس شناخته‌شده تست می‌شه).
      </div>
      <div style="display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap">
        <div>
          <label style="font-size:11px">منبع رنج IP</label>
          <select id="scanProviderSelect" style="width:170px">
            <option value="cloudflare">Cloudflare (وقتی دامنه پشتشه)</option>
            <option value="vercel">Vercel (آزمایشی، بدون Cloudflare)</option>
          </select>
        </div>
        <div>
          <label style="font-size:11px">چند تا آی‌پی سالم پیدا کنه</label>
          <input id="scanWantInput" type="number" min="1" max="50" value="10" style="width:100px">
        </div>
        <button type="button" class="btn-primary" onclick="scanAddrsNow()" id="scanIpsBtn">اسکن و پیدا کردن</button>
      </div>
      <div id="scanIpsStatus" class="mono" style="font-size:11px;color:var(--ink-dim);margin-top:8px"></div>
      <div id="scanIpsResult" class="mono" style="font-size:11px;margin-top:6px;display:flex;flex-direction:column;gap:3px"></div>
    </div>
    <div style="margin-bottom:14px">
      <label>یا از یه لیست آماده (فرمت: بلوک‌های جداشده با ----------، هر بلوک با یک خط # نامِ‌گروه)</label>
      <div style="display:flex;gap:8px">
        <input id="addrListUrl" dir="ltr" placeholder="https://.../ips.txt" style="flex:1">
        <button type="button" class="btn-ghost" onclick="saveAddrListUrl()">ذخیره</button>
      </div>
    </div>
    <div style="margin-bottom:14px">
      <label>اپراتور / گروه</label>
      <select id="ipOperatorSelect" style="width:100%"><option value="all">همه (توصیه‌شده)</option></select>
    </div>
    <div style="display:flex;gap:8px;align-items:flex-end;justify-content:space-between;margin-bottom:14px">
      <button type="button" class="btn-primary" onclick="fetchAddrOperators()" id="fetchAddrsBtn">دریافت لیست</button>
      <div>
        <label style="font-size:11px">تعداد کانفیگ (تعداد آی‌پی)</label>
        <input id="ipCountInput" type="number" min="1" value="20" style="width:100px">
      </div>
    </div>
    <div style="border-top:1px solid var(--line);padding-top:14px;margin-bottom:14px">
      <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
        <input type="checkbox" id="autoRotateToggle" onchange="toggleAutoRotateInputs()" style="width:auto">
        چرخش خودکار آی‌پی‌ها (هر چند دقیقه یک‌بار، دور از دیدت، دوباره N آی‌پی تصادفی انتخاب و جایگزین می‌شه)
      </label>
      <div id="autoRotateMinutesWrap" style="margin-top:8px;display:none">
        <label style="font-size:11px">هر چند دقیقه چرخش کنه</label>
        <input id="autoRotateMinutes" type="number" min="1" value="60" style="width:120px">
      </div>
    </div>
    <div id="addrListStatus" class="mono" style="font-size:12px;color:var(--ink-dim);margin-bottom:14px"></div>
    <div style="display:flex;gap:10px;margin-top:18px">
      <button class="btn-primary" style="flex:1" onclick="applySelectedAddrs()">اعمال — همه‌ی کانفیگ‌ها به یک سابسکریپشن وصل می‌مونن</button>
    </div>
    <div style="display:flex;gap:10px;margin-top:10px">
      <button class="btn-ghost" style="flex:1" onclick="closeAddrPicker()">بستن</button>
    </div>
  </div>
</div>

<script>
let CONFIGS = [];

function toast(msg, kind){
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = 'toast ' + (kind || '');
  el.innerHTML = '<span class="t-ic">' + (kind==='ok' ? '✓' : kind==='err' ? '✕' : '›') + '</span><span></span>';
  el.lastElementChild.textContent = msg;
  wrap.appendChild(el);
  setTimeout(()=>{ el.classList.add('hide'); setTimeout(()=>el.remove(), 350); }, 3200);
}

function tickClock(){
  const n = new Date();
  const p = x => String(x).padStart(2,'0');
  document.getElementById('hdrClock').textContent = p(n.getHours())+':'+p(n.getMinutes())+':'+p(n.getSeconds());
}
tickClock(); setInterval(tickClock, 1000);
function fmtUptime(sec){
  if(!sec && sec!==0) return '—';
  const d = Math.floor(sec/86400), h = Math.floor(sec%86400/3600), m = Math.floor(sec%3600/60);
  return (d ? d+'d ' : '') + h+'h '+m+'m';
}

document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
  t.classList.add('active');
  ['configs','logs','ext','backup'].forEach(name=>{
    document.getElementById('tab-'+name).style.display = (name===t.dataset.tab)?'':'none';
  });
  if(t.dataset.tab==='logs') loadLogs();
  if(t.dataset.tab==='ext'){ loadExtSettings(); loadExtMembers(); }
}));

function fmtBytes(n){
  if(!n) return '0 B';
  const units=['B','KB','MB','GB','TB']; let i=0; let v=n;
  while(v>=1024 && i<units.length-1){ v/=1024; i++; }
  return v.toFixed(v>=10||i===0?0:1)+' '+units[i];
}
function fmtDate(ts){ if(!ts) return '—'; return new Date(ts*1000).toLocaleString('fa-IR'); }

async function api(path, opts={}){
  const res = await fetch(path, {headers:{'Content-Type':'application/json'}, ...opts});
  if(res.status===401){ location.href='/'; throw new Error('unauthorized'); }
  const data = await res.json().catch(()=>({}));
  if(!res.ok) throw new Error(data.detail||'خطا');
  return data;
}

async function logout(){ await api('/api/logout', {method:'POST'}); location.href='/'; }

function animateNum(el, target, fmt){
  const from = parseFloat(el.dataset.v || '0') || 0;
  if(from === target){ el.textContent = fmt(target); return; }
  const t0 = performance.now(), dur = 500;
  function step(t){
    const k = Math.min(1, (t - t0)/dur);
    const eased = 1 - Math.pow(1-k, 3);
    el.textContent = fmt(from + (target-from)*eased);
    if(k < 1) requestAnimationFrame(step);
    else el.dataset.v = String(target);
  }
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  requestAnimationFrame(step);
  el.dataset.v = String(target);
}

function renderTrafficChart(series){
  const svg = document.getElementById('trafficChart');
  if(!svg) return;
  const W = 800, H = 150, PAD = 4;
  const data = (series || []).map(s => s.bytes || 0);
  const max = Math.max(...data, 1);
  const n = data.length || 24;
  const stepX = (W - PAD*2) / Math.max(1, n-1);
  const pts = data.map((v,i) => [PAD + i*stepX, H - PAD - (v/max)*(H-PAD*2-14)]);
  let grid = '', labels = '';
  for(let g=1; g<=3; g++){
    const y = (H/4)*g;
    grid += '<line class="gridline" x1="0" y1="'+y+'" x2="'+W+'" y2="'+y+'"/>';
  }

  data.forEach((v,i)=>{
    if(i % 6 === 0){
      const d = new Date(Date.now() - (n-1-i)*3600*1000);
      labels += '<text class="axis-label" x="'+pts[i][0]+'" y="'+(H-1)+'" text-anchor="middle">'+String(d.getHours()).padStart(2,'0')+'h</text>';
    }
  });
  let defs = '<defs><linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0%" stop-color="#39FF88" stop-opacity=".7"/><stop offset="100%" stop-color="#39FF88" stop-opacity="0"/>' +
    '</linearGradient></defs>';
  let line = '', area = '';
  if(pts.length){
    line = 'M' + pts.map(p => p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L');
    area = line + ' L'+pts[pts.length-1][0].toFixed(1)+','+(H-14)+' L'+pts[0][0].toFixed(1)+','+(H-14)+' Z';
  }
  const last = pts[pts.length-1];
  const dot = last ? ('<circle class="dot-glow" cx="'+last[0]+'" cy="'+last[1]+'" r="7"/>' +
    '<circle class="dot" cx="'+last[0]+'" cy="'+last[1]+'" r="3"/>') : '';
  svg.innerHTML = defs + grid + '<path class="area" d="'+area+'"/><path class="line" d="'+line+'"/>' + labels + dot;
  document.getElementById('chartPeak').innerHTML = 'اوج: <b style="color:var(--edge)">'+fmtBytes(max)+'</b>/h';

  const tip = document.getElementById('chartTip');
  const wrap = svg.parentElement;
  svg.onmousemove = (e) => {
    const rect = svg.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * W;
    let idx = Math.round((x - PAD)/stepX);
    idx = Math.max(0, Math.min(n-1, idx));
    const d = new Date(Date.now() - (n-1-idx)*3600*1000);
    tip.innerHTML = '<div class="t">'+String(d.getHours()).padStart(2,'0')+':00 — '+fmtBytes(data[idx])+'</div>';
    tip.style.display = 'block';
    const tx = Math.min(rect.width - 90, Math.max(4, (pts[idx][0]/W)*rect.width - 40));
    tip.style.left = tx + 'px';
    tip.style.top = '0px';
  };
  svg.onmouseleave = () => { tip.style.display = 'none'; };
}

let prevStats = { online: 0, total_used_bytes: 0 };
async function loadStats(){
  const s = await api('/api/stats');
  const onlineDelta = (s.online||0) - (prevStats.online||0);
  const trendUp = onlineDelta >= 0;
  document.getElementById('stats').innerHTML = \`
    <div class="stat"><div class="stat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></div><div class="num" id="stCfg">0</div><div class="lbl">کانفیگ (\${s.active_configs||0} فعال)</div></div>
    <div class="stat"><div class="stat-icon" style="color:var(--online);border-color:rgba(57,255,136,.35)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg></div><div class="num" style="color:var(--online)" id="stOnline">0</div><div class="lbl">آنلاین</div><span class="trend \${trendUp?'up':'down'}" id="stTrend"></span></div>
    <div class="stat"><div class="stat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17l5-5 4 4 8-8"/><path d="M15 8h5v5"/></svg></div><div class="num" id="stTraffic">0</div><div class="lbl">ترافیک کل\${s.total_limit_bytes ? ' / '+fmtBytes(s.total_limit_bytes) : ''}</div></div>
    <div class="stat"><div class="stat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><circle cx="7" cy="7" r=".8" fill="currentColor"/><circle cx="7" cy="17" r=".8" fill="currentColor"/></svg></div><div class="num mono" style="font-size:14px">\${s.backend}</div><div class="lbl">بک‌اند · \${fmtUptime(s.uptime_sec)}</div></div>
  \`;
  animateNum(document.getElementById('stCfg'), s.config_count||0, v=>Math.round(v).toString());
  animateNum(document.getElementById('stOnline'), s.online||0, v=>Math.round(v).toString());
  animateNum(document.getElementById('stTraffic'), s.total_used_bytes||0, v=>fmtBytes(v));
  const tr = document.getElementById('stTrend');
  if(tr && onlineDelta !== 0) tr.textContent = (trendUp?'▲ +':'▼ ') + onlineDelta;
  prevStats = { online: s.online||0, total_used_bytes: s.total_used_bytes||0 };
  renderRequestUsage(s);
  renderTrafficChart(s.traffic_series);
  const upEl = document.getElementById('hdrUptime');
  if(upEl) upEl.textContent = 'UP ' + fmtUptime(s.uptime_sec);
}

function renderRequestUsage(s){
  const used = s.requests_today || 0;
  const limit = s.requests_limit || 100000;
  const pct = Math.min(100, (used/limit)*100);
  const bar = document.getElementById('reqUsageBar');
  bar.style.width = pct.toFixed(1)+'%';
  bar.style.background = pct >= 90 ? 'var(--danger)' : (pct >= 70 ? '#e0a53f' : 'var(--online)');
  document.getElementById('reqUsageText').textContent = used.toLocaleString('en-US')+' / '+limit.toLocaleString('en-US')+' ('+pct.toFixed(1)+'%)';
  const limitInput = document.getElementById('reqLimitInput');
  if(document.activeElement !== limitInput) limitInput.value = limit;
  const hist = s.requests_history || [];
  document.getElementById('reqUsageHistory').textContent = hist.map(h => h.day.slice(5)+': '+h.count.toLocaleString('en-US')).join('   |   ');
}

async function saveRequestLimit(){
  const val = parseInt(document.getElementById('reqLimitInput').value, 10);
  if(!val || val < 1) return;
  await api('/api/request-limit', {method:'POST', body: JSON.stringify({limit: val})});
  toast('سقف روزانه ذخیره شد', 'ok');
  loadStats();
}

async function loadConfigs(){
  let data;
  try{
    data = await api('/api/configs');
  }catch(e){

    const banner = document.getElementById('configLoadError');
    if(banner){ banner.style.display='block'; banner.textContent = 'خطا در دریافت لیست کانفیگ‌ها (داده‌ها پاک نشدن؛ این فقط خطای بارگذاریه): ' + e.message; }
    return;
  }
  const banner = document.getElementById('configLoadError');
  if(banner) banner.style.display='none';
  CONFIGS = data.configs;
  const sel = document.getElementById('logFilter');
  sel.innerHTML = '<option value="">همه</option>' + CONFIGS.map(c=>\`<option value="\${c.id}">\${escHtml(c.name)}</option>\`).join('');
  renderConfigRows();
}

function renderConfigRows(){
  const q = (document.getElementById('cfgSearch')?.value || '').trim().toLowerCase();
  const rows = CONFIGS.filter(c => !q || c.name.toLowerCase().includes(q) || (c.location||'').toLowerCase().includes(q));
  const tbody = document.getElementById('configRows');
  if(!rows.length){
    tbody.innerHTML = '<tr><td colspan="6" style="color:var(--ink-dim);text-align:center;padding:16px">'+(q ? 'چیزی مطابق جستجو پیدا نشد' : 'هنوز کانفیگی نساختی — با دکمه‌ی «کانفیگ جدید» شروع کن')+'</td></tr>';
    return;
  }
  tbody.innerHTML = rows.map(c=>{
    const usedPct = c.traffic_limit_bytes ? Math.min(100, (c.used_bytes/c.traffic_limit_bytes)*100) : 0;
    const barCls = usedPct >= 90 ? 'over' : (usedPct >= 70 ? 'hot' : '');
    const flag = c.location ? '<span class="flag-badge">'+flagEmoji(c.location)+'</span>' : '';
    const nameHtml = escHtml(c.name);
    return \`
    <tr>
      <td><span class="cfg-name">\${flag}\${nameHtml}</span>\${c.traffic_limit_bytes?('<div class="cfg-usage-bar"><i class="'+barCls+'" style="width:'+usedPct.toFixed(1)+'%"></i></div>'):''}</td>
      <td><span class="pill \${c.enabled?'on':'off'}">\${c.enabled?'فعال':'غیرفعال'}</span></td>
      <td>\${c.online}</td>
      <td>\${fmtBytes(c.used_bytes)}\${c.traffic_limit_bytes?' / '+fmtBytes(c.traffic_limit_bytes):''}</td>
      <td>\${fmtDate(c.expires_at)}</td>
      <td style="white-space:nowrap">
        <div class="row-actions">
          <button class="btn-ghost" onclick="showLink('\${c.id}')">لینک</button>
          <button class="btn-ghost" onclick="showSub('\${c.id}')">ساب</button>
          <button class="btn-ghost" onclick="editConfig('\${c.id}')">ویرایش</button>
          <button class="btn-ghost" onclick="toggleConfig('\${c.id}', \${!c.enabled})">\${c.enabled?'خاموش':'روشن'}</button>
          <button class="btn-ghost" onclick="resetUsage('\${c.id}')">ریست</button>
          <button class="btn-ghost" onclick="filterLogsFor('\${c.id}')">لاگ</button>
          <button class="btn-ghost danger" onclick="deleteConfig('\${c.id}')">حذف</button>
        </div>
      </td>
    </tr>\`;
  }).join('');
}

function filterLogsFor(id){
  document.getElementById('logFilter').value = id;
  document.querySelector('.tab[data-tab=logs]').click();
}

async function loadLogs(){
  const cid = document.getElementById('logFilter').value;
  const data = await api('/api/logs'+(cid?('?config_id='+cid):''));
  document.getElementById('logRows').innerHTML = data.logs.map(l=>\`
    <tr><td class="mono">\${fmtDate(l.ts)}</td><td>\${escHtml(l.config_name||'')}</td><td class="mono" dir="ltr">\${escHtml(l.ip||'')}</td>
    <td class="mono" dir="ltr">\${escHtml(l.address||'')}:\${l.port}</td><td>\${fmtBytes(l.bytes)}</td></tr>\`).join('') || '<tr><td colspan="5" style="color:var(--ink-dim)">رکوردی نیست</td></tr>';
}

const COUNTRIES = [
  ["DE", "آلمان"], ["NL", "هلند"], ["FR", "فرانسه"],
  ["GB", "بریتانیا"], ["US", "آمریکا"], ["CA", "کانادا"], ["TR", "ترکیه"], ["AE", "امارات"],
  ["SG", "سنگاپور"], ["JP", "ژاپن"], ["FI", "فنلاند"], ["SE", "سوئد"], ["RU", "روسیه"],
  ["IN", "هند"], ["AU", "استرالیا"], ["BR", "برزیل"], ["ES", "اسپانیا"], ["IT", "ایتالیا"],
  ["PL", "لهستان"], ["CH", "سوئیس"],
];
function flagEmoji(cc){
  if(!cc) return '🌐';
  const up = String(cc).toUpperCase().replace(/[^A-Z]/g,'');
  if(up.length!==2) return '🌐';
  const pts = [...up].map(c=>127397+c.charCodeAt(0));
  return String.fromCodePoint.apply(null, pts);
}

function fillCountrySelect(el, mode){
  const special = mode === 'fetch' ? [["ALL", "🌐 همه"]] : [["", "بدون برچسب"]];
  const rows = special.concat(COUNTRIES);
  el.innerHTML = rows.map(([code,name])=>{
    const label = code && code!=='ALL' ? (flagEmoji(code)+' '+name+' ('+code+')') : name;
    return '<option value="'+code+'">'+label+'</option>';
  }).join('');
}

function openConfigModal(){
  document.getElementById('modalTitle').textContent='کانفیگ جدید';
  document.getElementById('cfgId').value='';
  document.getElementById('cfgName').value='';
  document.getElementById('cfgTraffic').value=0;
  document.getElementById('cfgExpires').value=0;
  document.getElementById('cfgExpires').dataset.prefill='';
  document.getElementById('cfgWsPath').value = genTunnelPathUi();
  document.getElementById('cfgIpLimit').value=0;
  document.getElementById('cfgPort').value=443;
  document.getElementById('cfgFp').value='chrome';
  document.getElementById('cfgAlpn').value='http/1.1';
  document.getElementById('cfgOutbounds').value='';
  document.getElementById('cfgAddrs').value='';
  document.getElementById('cfgBlocklist').value='';
  document.getElementById('addrsTestResult').innerHTML='';
  document.getElementById('cfgIpOperator').value='all';
  document.getElementById('cfgIpCount').value='20';
  document.getElementById('cfgAutoRotate').value='0';
  document.getElementById('cfgRotateMinutes').value='0';
  updateAutoRotateSummary();
  fillCountrySelect(document.getElementById('cfgLocation'), 'location');
  document.getElementById('cfgLocation').value='';
  document.getElementById('configModalBg').style.display='flex';
}
function closeConfigModal(){ document.getElementById('configModalBg').style.display='none'; }

function editConfig(id){
  const c = CONFIGS.find(x=>x.id===id);
  if(!c) return;
  document.getElementById('modalTitle').textContent='ویرایش کانفیگ';
  document.getElementById('cfgId').value=c.id;
  document.getElementById('cfgName').value=c.name;
  document.getElementById('cfgTraffic').value=(c.traffic_limit_bytes/1073741824)||0;
  document.getElementById('cfgExpires').value = c.expires_at ? Math.max(1, Math.ceil((c.expires_at - Date.now()/1000)/86400)) : 0;
  document.getElementById('cfgExpires').dataset.prefill = document.getElementById('cfgExpires').value;
  document.getElementById('cfgWsPath').value = c.ws_path || '';
  document.getElementById('cfgIpLimit').value=c.ip_limit||0;
  document.getElementById('cfgPort').value=c.port||443;
  document.getElementById('cfgFp').value=c.fingerprint||'chrome';
  document.getElementById('cfgAlpn').value=c.alpn||'http/1.1';
  document.getElementById('cfgOutbounds').value=(c.outbounds||[]).join('\\n');
  document.getElementById('cfgAddrs').value=(c.addrs||[]).join('\\n');
  document.getElementById('cfgBlocklist').value=(c.blocklist||[]).join('\\n');
  document.getElementById('addrsTestResult').innerHTML='';
  document.getElementById('cfgIpOperator').value=c.ip_operator||'all';
  document.getElementById('cfgIpCount').value=c.ip_count||20;
  document.getElementById('cfgAutoRotate').value=c.auto_rotate?'1':'0';
  document.getElementById('cfgRotateMinutes').value=c.rotate_minutes||0;
  updateAutoRotateSummary();
  fillCountrySelect(document.getElementById('cfgLocation'), 'location');
  document.getElementById('cfgLocation').value=c.location||'';
  document.getElementById('configModalBg').style.display='flex';
}

async function testAddrs(){
  const raw = document.getElementById('cfgAddrs').value;
  const ips = raw.split(/[\\n,]+/).map(s=>s.trim()).filter(Boolean);
  const box = document.getElementById('addrsTestResult');
  if(!ips.length){ box.innerHTML = '<div style="color:var(--ink-dim)">چیزی برای تست وارد نشده</div>'; return; }
  const btn = document.getElementById('testIpsBtn');
  btn.disabled = true; btn.textContent = 'در حال تست...';
  box.innerHTML = ips.map(ip=>'<div id="testrow-'+cssEsc(ip)+'">⏳ '+escHtml(ip)+' — در حال بررسی…</div>').join('');
  await Promise.all(ips.map(async ip=>{
    const row = document.getElementById('testrow-'+cssEsc(ip));
    try{
      const data = await api('/api/addr-probe', {method:'POST', body: JSON.stringify({ip})});
      if(data.ok){ row.innerHTML = '✅ '+escHtml(ip)+' — سالم ('+data.ms+'ms)'; row.style.color='var(--online)'; }
      else { row.innerHTML = '❌ '+escHtml(ip)+' — '+escHtml(data.error || ('کد '+data.status)); row.style.color='var(--danger)'; }
    }catch(e){ row.innerHTML = '❌ '+escHtml(ip)+' — خطا'; row.style.color='var(--danger)'; }
  }));
  btn.disabled = false; btn.textContent = 'تست آی‌پی‌ها';
}
function cssEsc(s){ return s.replace(/[^a-zA-Z0-9_-]/g, m => '_'+m.charCodeAt(0)+'_'); }

function openOutboundPicker(){
  document.getElementById('outboundPickerBg').style.display='flex';
  document.getElementById('outboundListRows').innerHTML='';
  document.getElementById('outboundListStatus').textContent='';
  fillCountrySelect(document.getElementById('outboundPickerCountry'), 'fetch');
  const cur = document.getElementById('cfgLocation').value;
  document.getElementById('outboundPickerCountry').value = cur && cur!=='' ? cur : 'ALL';
  loadOutboundListUrl();
}
function closeOutboundPicker(){ document.getElementById('outboundPickerBg').style.display='none'; }

async function loadOutboundListUrl(){
  try{
    const data = await api('/api/outbound-list-url');
    document.getElementById('outboundListUrl').value = data.url || '';
  }catch(e){ /* ignore */ }
}
async function saveOutboundListUrl(){
  const url = document.getElementById('outboundListUrl').value.trim();
  await api('/api/outbound-list-url', {method:'POST', body: JSON.stringify({url})});
  document.getElementById('outboundListStatus').textContent = 'ذخیره شد.';
}

async function fetchOutboundList(){
  const btn = document.getElementById('fetchOutboundListBtn');
  const status = document.getElementById('outboundListStatus');
  const rows = document.getElementById('outboundListRows');
  const country = document.getElementById('outboundPickerCountry').value || 'ALL';
  btn.disabled = true; btn.textContent = 'در حال دریافت...';
  rows.innerHTML = '';
  status.style.color = 'var(--ink-dim)';
  status.textContent = 'در حال دریافت لیست...';
  try{
    const data = await api('/api/outbound-list?country='+encodeURIComponent(country));
    const outbounds = data.outbounds || [];
    window.OUT_LIST_CACHE = outbounds;
    const flag = flagEmoji(country);
    if(!outbounds.length){
      status.textContent = 'لیست خالی بود.';
    } else {
      status.textContent = outbounds.length + ' پروکسی ' + flag + ' پیدا شد — یکی رو انتخاب کن یا از «انتخاب تصادفی» استفاده کن:';
      rows.innerHTML = outbounds.map((p, i) => {
        const safe = escHtml(p);
        return '<button type="button" class="btn-ghost mono" style="text-align:left;justify-content:flex-start;direction:ltr;width:100%" onclick="selectOutboundIdx('+i+')">'+flag+' '+safe+'</button>';
      }).join('');
    }
  }catch(e){
    status.style.color = 'var(--danger)';
    status.textContent = e.message || 'خطا در دریافت لیست';
  }
  btn.disabled = false; btn.textContent = 'دریافت لیست';
}
function escHtml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
const TUNNEL_SEGS_UI = ['assets','static','cdn','media','js','data','files','uploads'];
const TUNNEL_NAMES_UI = ['app','main','core','runtime','vendor','bundle','chunk','common','module','index'];
function genTunnelPathUi(){
  const pick = (a) => a[Math.floor(Math.random()*a.length)];
  const hex = Math.floor(Math.random()*0xffffff).toString(16).padStart(6,'0');
  return '/'+pick(TUNNEL_SEGS_UI)+'/'+pick(TUNNEL_NAMES_UI)+'-'+hex+'.js';
}
function genWsPath(){
  document.getElementById('cfgWsPath').value = genTunnelPathUi();
}
function syncLocationFromPicker(){
  const country = document.getElementById('outboundPickerCountry').value;
  if(country && country !== 'ALL'){
    document.getElementById('cfgLocation').value = country;
  }
}

function selectOutboundIdx(i){
  const p = (window.OUT_LIST_CACHE||[])[i];
  if(!p) return;
  appendOutbounds([p]);
  syncLocationFromPicker();
  closeOutboundPicker();
}

function pickRandomOutbounds(){
  const all = window.OUT_LIST_CACHE || [];
  if(!all.length){ document.getElementById('outboundListStatus').textContent = 'اول لیست رو دریافت کن.'; return; }
  const n = Math.max(1, parseInt(document.getElementById('outboundPickCount').value || '1', 10));
  const shuffled = all.slice().sort(()=>Math.random()-0.5);
  const picked = shuffled.slice(0, Math.min(n, shuffled.length));
  appendOutbounds(picked);
  syncLocationFromPicker();
  document.getElementById('outboundListStatus').textContent = picked.length + ' پروکسی به لیست کانفیگ اضافه شد و لینک‌ها با همین لوکیشن هماهنگ شدند.';
  closeOutboundPicker();
}

function appendOutbounds(list){
  const ta = document.getElementById('cfgOutbounds');
  const existing = ta.value.split(/[\\n,]+/).map(s=>s.trim()).filter(Boolean);
  const merged = existing.concat(list.filter(p => existing.indexOf(p) === -1));
  ta.value = merged.join('\\n');
}

function updateAutoRotateSummary(){
  const el = document.getElementById('autoRotateSummary');
  const on = document.getElementById('cfgAutoRotate').value==='1';
  const mins = document.getElementById('cfgRotateMinutes').value;
  el.textContent = on ? ('چرخش خودکار فعاله — هر '+mins+' دقیقه یک‌بار.') : '';
}

function openAddrPicker(){
  document.getElementById('addrPickerBg').style.display='flex';
  document.getElementById('addrListStatus').textContent='';
  document.getElementById('ipOperatorSelect').innerHTML='<option value="all">همه (توصیه‌شده)</option>';
  document.getElementById('ipCountInput').value = document.getElementById('cfgIpCount').value || 20;
  const isAuto = document.getElementById('cfgAutoRotate').value==='1';
  document.getElementById('autoRotateToggle').checked = isAuto;
  document.getElementById('autoRotateMinutes').value = document.getElementById('cfgRotateMinutes').value || 60;
  toggleAutoRotateInputs();
  loadAddrListUrl();
}
function closeAddrPicker(){ document.getElementById('addrPickerBg').style.display='none'; }

function toggleAutoRotateInputs(){
  const on = document.getElementById('autoRotateToggle').checked;
  document.getElementById('autoRotateMinutesWrap').style.display = on ? '' : 'none';
}

async function scanAddrsNow(){
  const btn = document.getElementById('scanIpsBtn');
  const status = document.getElementById('scanIpsStatus');
  const box = document.getElementById('scanIpsResult');
  let want = parseInt(document.getElementById('scanWantInput').value, 10);
  if(isNaN(want) || want < 1) want = 10;
  const provider = document.getElementById('scanProviderSelect').value === 'vercel' ? 'vercel' : 'cloudflare';
  btn.disabled = true; btn.textContent = 'در حال اسکن... (چند ثانیه طول می‌کشه)';
  status.style.color = 'var(--ink-dim)';
  status.textContent = provider === 'vercel'
    ? 'در حال تست آی‌پی‌های Vercel و اندازه‌گیری تأخیر (پینگ) هرکدوم...'
    : 'در حال تست آی‌پی‌های تصادفی از رنج‌های Cloudflare...';
  box.innerHTML = '';
  window.SCANNED_ADDRS = [];
  try{
    const data = await api('/api/addr-scan', {method:'POST', body: JSON.stringify({want, provider})});
    const found = data.found || [];
    window.SCANNED_ADDRS = found.map(r=>r.ip);
    status.style.color = found.length ? 'var(--success, #2e7d32)' : 'var(--danger)';
    status.textContent = found.length
      ? (found.length + ' آی‌پی سالم از ' + data.tested + ' تست پیدا شد.')
      : (provider === 'cloudflare'
          ? ('هیچ‌کدوم از ' + data.tested + ' آی‌پی جواب ندادن — یعنی این دامنه پشتِ Cloudflare نیست (یا هنوز ابر نارنجی فعال نشده). این تکنیک بدون Cloudflare جلوی این دیپلوی کار نمی‌کنه.')
          : ('هیچ‌کدوم از ' + data.tested + ' آی‌پی Vercel جواب ندادن. این حالت آزمایشیه و ممکنه اصلاً روی این دامنه کار نکنه؛ اگه دامنه رو ببری پشتِ Cloudflare، حالت «Cloudflare» رو امتحان کن.'));
    box.innerHTML = found.map(r => '<div style="display:flex;justify-content:space-between"><span>'+escHtml(r.ip)+'</span><span style="color:var(--success,#2e7d32)">'+r.ms+'ms</span></div>').join('');
    if(!found.length && data.failReasons && Object.keys(data.failReasons).length){
      const reasons = Object.entries(data.failReasons).map(([k,v]) => escHtml(k)+': '+v).join(' — ');
      const reasonEl = document.createElement('div');
      reasonEl.style.color = 'var(--ink-dim)';
      reasonEl.style.marginTop = '4px';
      reasonEl.textContent = 'علت رد شدن‌ها: ' + reasons;
      box.appendChild(reasonEl);
    }
    if(found.length){
      const applyBtn = document.createElement('button');
      applyBtn.type = 'button';
      applyBtn.className = 'btn-ghost';
      applyBtn.style.marginTop = '8px';
      applyBtn.textContent = 'استفاده از این آی‌پی‌ها';
      applyBtn.onclick = applyScannedAddrs;
      box.appendChild(applyBtn);
    }
  }catch(e){
    status.style.color = 'var(--danger)';
    status.textContent = e.message || 'خطا در اسکن';
  }
  btn.disabled = false; btn.textContent = 'اسکن و پیدا کردن';
}
function applyScannedAddrs(){
  const ips = window.SCANNED_ADDRS || [];
  if(!ips.length) return;
  document.getElementById('cfgAddrs').value = ips.join('\\n');
  document.getElementById('cfgIpCount').value = ips.length;
  closeAddrPicker();
}

async function loadAddrListUrl(){
  try{
    const data = await api('/api/addr-url');
    document.getElementById('addrListUrl').value = data.url || '';
  }catch(e){ /* ignore */ }
}
async function saveAddrListUrl(){
  const url = document.getElementById('addrListUrl').value.trim();
  await api('/api/addr-url', {method:'POST', body: JSON.stringify({url})});
  document.getElementById('addrListStatus').textContent = 'ذخیره شد.';
}

async function fetchAddrOperators(){
  const btn = document.getElementById('fetchAddrsBtn');
  const status = document.getElementById('addrListStatus');
  const sel = document.getElementById('ipOperatorSelect');
  const prevValue = sel.value;
  btn.disabled = true; btn.textContent = 'در حال دریافت...';
  status.style.color = 'var(--ink-dim)';
  status.textContent = 'در حال دریافت لیست...';
  try{
    const data = await api('/api/addr-list');
    const operators = data.operators || {};
    window.ADDR_GROUPS = operators;
    const keys = Object.keys(operators);
    sel.innerHTML = '<option value="all">همه (توصیه‌شده)</option>' + keys.map(k=>'<option value="'+escHtml(k)+'">'+escHtml(k)+'</option>').join('');
    sel.value = keys.indexOf(prevValue) !== -1 || prevValue==='all' ? prevValue : 'all';
    const total = keys.reduce((s,k)=>s+operators[k].length,0);
    status.textContent = keys.length + ' گروه، ' + total + ' آی‌پی پیدا شد.';
  }catch(e){
    status.style.color = 'var(--danger)';
    status.textContent = e.message || 'خطا در دریافت لیست';
  }
  btn.disabled = false; btn.textContent = 'دریافت لیست';
}

function applySelectedAddrs(){
  const operators = window.ADDR_GROUPS || {};
  const operator = document.getElementById('ipOperatorSelect').value;
  let count = parseInt(document.getElementById('ipCountInput').value, 10);
  if(isNaN(count) || count < 1) count = 10;
  let pool = [];
  if(operator === 'all'){
    Object.values(operators).forEach(ips => { pool = pool.concat(ips); });
  } else {
    pool = operators[operator] || [];
  }
  pool = [...new Set(pool)];
  if(!pool.length){
    document.getElementById('addrListStatus').textContent = 'اول لیست رو دریافت کن (یا گروه دیگه‌ای انتخاب کن).';
    return;
  }
  let selected;
  if(count >= pool.length){ selected = pool; }
  else {
    const shuffled = pool.slice();
    for(let i=shuffled.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]; }
    selected = shuffled.slice(0, count);
  }

  document.getElementById('cfgAddrs').value = selected.join('\\n');
  document.getElementById('cfgIpOperator').value = operator;
  document.getElementById('cfgIpCount').value = count;
  const isAuto = document.getElementById('autoRotateToggle').checked;
  document.getElementById('cfgAutoRotate').value = isAuto ? '1' : '0';
  document.getElementById('cfgRotateMinutes').value = document.getElementById('autoRotateMinutes').value || 0;
  updateAutoRotateSummary();
  closeAddrPicker();
}

async function saveConfig(){
  const id = document.getElementById('cfgId').value;
  const expEl = document.getElementById('cfgExpires');
  const body = {
    name: document.getElementById('cfgName').value,
    traffic_limit_gb: parseFloat(document.getElementById('cfgTraffic').value||0),
    expires_days: parseInt(expEl.value||0),
    ip_limit: parseInt(document.getElementById('cfgIpLimit').value||0),
    port: parseInt(document.getElementById('cfgPort').value||443),
    fingerprint: document.getElementById('cfgFp').value,
    alpn: document.getElementById('cfgAlpn').value,
    ws_path: document.getElementById('cfgWsPath').value.trim(),
    outbounds: document.getElementById('cfgOutbounds').value,
    addrs: document.getElementById('cfgAddrs').value,
    location: document.getElementById('cfgLocation').value,
    ip_operator: document.getElementById('cfgIpOperator').value,
    ip_count: parseInt(document.getElementById('cfgIpCount').value||20),
    auto_rotate: document.getElementById('cfgAutoRotate').value==='1',
    rotate_minutes: parseInt(document.getElementById('cfgRotateMinutes').value||0),
    blocklist: document.getElementById('cfgBlocklist').value,
  };
  if(id && expEl.dataset.prefill !== undefined && parseInt(expEl.value||0) === parseInt(expEl.dataset.prefill||0)){
    delete body.expires_days;
  }
  const btns = document.querySelectorAll('#configModalBg button');
  if([...btns].some((b)=>b.disabled)) return;
  btns.forEach((b)=>{ b.disabled = true; });
  try{
    if(id){
      await api('/api/configs/'+id, {method:'PATCH', body: JSON.stringify(body)});
    } else {
      await api('/api/configs', {method:'POST', body: JSON.stringify(body)});
    }
    toast(id ? 'کانفیگ به‌روزرسانی شد' : 'کانفیگ ساخته شد', 'ok');
    closeConfigModal();
    await Promise.all([loadConfigs(), loadStats()]);
  }finally{
    btns.forEach((b)=>{ b.disabled = false; });
  }
}

async function toggleConfig(id, enabled){
  await api('/api/configs/'+id, {method:'PATCH', body: JSON.stringify({enabled})});
  toast(enabled ? 'کانفیگ روشن شد' : 'کانفیگ خاموش شد', 'ok');
  loadConfigs();
}
async function resetUsage(id){
  await api('/api/configs/'+id, {method:'PATCH', body: JSON.stringify({reset_usage:true})});
  toast('مصرف ریست شد', 'ok');
  loadConfigs(); loadStats();
}
async function deleteConfig(id){
  if(!confirm('این کانفیگ حذف شود؟')) return;
  await api('/api/configs/'+id, {method:'DELETE'});
  toast('کانفیگ حذف شد', 'ok');
  loadConfigs(); loadStats();
}

function renderQr(text){
  const box = document.getElementById('qrBox');
  if(!box) return;
  box.innerHTML = '';
  if(!text){ box.style.display = 'none'; return; }
  if(text.length > 2000 || typeof qrcode === 'undefined'){
    box.style.display = 'flex';
    box.innerHTML = '<div class="mono" style="font-size:12px;color:var(--ink-dim)">متن برای QR طولانی است — از لینک متنی استفاده کن</div>';
    return;
  }
  try{
    box.style.display = 'flex';

    const qr = qrcode(0, 'M');
    qr.addData(text);
    qr.make();
    const svgTag = qr.createSvgTag({ cellSize: 4, margin: 4, scalable: true });
    box.innerHTML = svgTag;
    const svgEl = box.querySelector('svg');
    if(svgEl){ svgEl.style.width = '180px'; svgEl.style.height = '180px'; svgEl.removeAttribute('width'); svgEl.removeAttribute('height'); svgEl.style.background='#fff'; svgEl.style.borderRadius='6px'; }
  }catch(e){
    box.style.display = 'none';
  }
}

function showLink(id){
  const c = CONFIGS.find(x=>x.id===id);
  const links = (c.links && c.links.length ? c.links : [c.link]);
  document.getElementById('linkText').value = links.join('\\n\\n');
  document.getElementById('linkCount').textContent = links.length>1 ? (links.length+' لینک (به ازای هر آی‌پی تمیز، یک لینک)') : '';
  renderQr(links[0]);
  document.getElementById('linkModalBg').style.display='flex';
}
function showSub(id){
  const c = CONFIGS.find(x=>x.id===id);
  document.getElementById('linkText').value = c.sub_url;
  const n = (c.addrs && c.addrs.length) ? c.addrs.length : 1;
  document.getElementById('linkCount').textContent = 'لینک سابسکریپشن — شامل '+n+' کانفیگ. این لینک رو توی برنامه‌ی کلاینت به‌عنوان Subscription وارد کن.';
  renderQr(c.sub_url);
  document.getElementById('linkModalBg').style.display='flex';
}
function downloadLinkTxt(){
  const t = document.getElementById('linkText').value;
  if(!t) return;
  const blob = new Blob([t], {type:'text/plain;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'links.txt';
  a.click();
  URL.revokeObjectURL(a.href);
}
async function copyLink(){
  const t = document.getElementById('linkText').value;
  if(!t) return;
  let ok = false;
  try{
    await navigator.clipboard.writeText(t); ok = true;
  }catch{

    const ta = document.getElementById('linkText');
    ta.select();
    try{ ok = document.execCommand('copy'); }catch{ ok = false; }
  }
  toast(ok ? 'کپی شد ✓' : 'کپی نشد — دستی انتخاب و کپی کن', ok ? 'ok' : 'err');
}

async function loadExtSettings(){
  const s = await api('/api/ext/settings');
  document.getElementById('extEnabled').checked = s.enabled;
  document.getElementById('extToken').placeholder = s.token_masked || '123456:ABC-...';
  document.getElementById('extStatus').textContent = s.webhook_url ? ('Webhook: '+s.webhook_url) : '';
  document.getElementById('adminList').innerHTML = s.admins.map(a=>\`
    <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)">
      <span class="mono">\${a.id}</span>
      <button class="btn-ghost danger" onclick="removeExtAdmin('\${a.id}')">حذف</button>
    </div>\`).join('') || '<div style="color:var(--ink-dim)">ادمینی ثبت نشده</div>';
}
let _savingExt = false;
async function saveExtSettings(){
  if(_savingExt) return;
  _savingExt = true;
  try{
    const token = document.getElementById('extToken').value.trim();
    const enabled = document.getElementById('extEnabled').checked;
    await api('/api/ext/settings', {method:'POST', body: JSON.stringify({token, enabled})});
    await loadExtSettings();
  }finally{ _savingExt = false; }
}
let _addingAdmin = false;
async function addExtAdmin(){
  if(_addingAdmin) return;
  _addingAdmin = true;
  try{
    const id = document.getElementById('newAdminId').value.trim();
    if(!id) return;
    await api('/api/ext/admins', {method:'POST', body: JSON.stringify({id})});
    document.getElementById('newAdminId').value='';
    await loadExtSettings();
  }finally{ _addingAdmin = false; }
}
let _removingAdmin = false;
async function removeExtAdmin(id){
  if(_removingAdmin) return;
  _removingAdmin = true;
  try{
    await api('/api/ext/admins/'+id, {method:'DELETE'});
    await loadExtSettings();
  }finally{ _removingAdmin = false; }
}

function timeAgoFa(ts){
  if(!ts) return '—';
  const diff = Date.now()/1000 - ts;
  if(diff < 60) return 'همین الان';
  if(diff < 3600) return Math.floor(diff/60)+' دقیقه پیش';
  if(diff < 86400) return Math.floor(diff/3600)+' ساعت پیش';
  return Math.floor(diff/86400)+' روز پیش';
}
async function loadExtMembers(){
  const data = await api('/api/ext/members');
  const members = data.members || [];
  document.getElementById('memberCount').textContent = 'اعضای ثبت‌شده: '+members.length;
  document.getElementById('memberRows').innerHTML = members.map(m=>\`
    <tr>
      <td>\${escHtml(m.first_name||'—')}</td>
      <td class="mono">\${m.username ? '@'+escHtml(m.username) : '—'}</td>
      <td class="mono">\${escHtml(m.id)}</td>
      <td class="mono" style="color:var(--ink-dim)">\${timeAgoFa(m.last_seen)}</td>
      <td><button class="btn-ghost" onclick="openDmModal('\${m.id}','\${escHtml(m.first_name||m.id)}')">پیام</button></td>
    </tr>\`).join('') || '<tr><td colspan="5" style="color:var(--ink-dim);text-align:center;padding:16px">هنوز عضوی نداری</td></tr>';
}
async function sendBroadcast(){
  const text = document.getElementById('broadcastText').value.trim();
  const target = document.getElementById('broadcastTarget').value;
  const status = document.getElementById('broadcastStatus');
  const btn = document.getElementById('broadcastBtn');
  if(!text){ status.style.color='var(--danger)'; status.textContent='متن پیام رو بنویس'; return; }
  if(!confirm('ارسال به «'+(target==='all'?'همه‌ی اعضا':'فقط ادمین‌ها')+'» — مطمئنی؟')) return;
  btn.disabled = true; btn.textContent = 'در حال ارسال...';
  status.style.color = 'var(--ink-dim)'; status.textContent = 'در حال ارسال، ممکنه چند لحظه طول بکشه...';
  try{
    const data = await api('/api/ext/broadcast', {method:'POST', body: JSON.stringify({text, target})});
    status.style.color = 'var(--online)';
    status.textContent = data.sent+' نفر دریافت کردن، '+data.failed+' ناموفق'+(data.removed?(' ('+data.removed+' نفر بلاک کرده بودن و از لیست حذف شدن)'):'')+'.';
    document.getElementById('broadcastText').value='';
    if(data.removed) loadExtMembers();
  }catch(e){ status.style.color='var(--danger)'; status.textContent = e.message; }
  finally{ btn.disabled=false; btn.textContent='ارسال'; }
}
let dmTargetId = null;
function openDmModal(id, label){
  dmTargetId = id;
  document.getElementById('dmTargetLabel').textContent = label;
  document.getElementById('dmText').value = '';
  document.getElementById('dmStatus').textContent = '';
  document.getElementById('dmModal').style.display = 'flex';
}
function closeDmModal(){ document.getElementById('dmModal').style.display = 'none'; dmTargetId = null; }
let _sendingDm = false;
async function sendDm(){
  const text = document.getElementById('dmText').value.trim();
  const status = document.getElementById('dmStatus');
  if(!text || !dmTargetId || _sendingDm) return;
  _sendingDm = true;
  status.style.color = 'var(--ink-dim)'; status.textContent = 'در حال ارسال...';
  try{
    const data = await api('/api/ext/broadcast', {method:'POST', body: JSON.stringify({text, target:[dmTargetId]})});
    if(data.sent > 0){ closeDmModal(); }
    else { status.style.color='var(--danger)'; status.textContent = 'ارسال نشد — احتمالاً کاربر ربات رو بلاک کرده.'; loadExtMembers(); }
  }catch(e){ status.style.color='var(--danger)'; status.textContent = e.message; }
  finally{ _sendingDm = false; }
}

let _restoring = false;
async function doRestore(){
  const file = document.getElementById('restoreFile').files[0];
  const status = document.getElementById('restoreStatus');
  if(!file){ status.textContent='یک فایل انتخاب کنید'; return; }
  if(_restoring) return;
  _restoring = true;
  const mode = document.querySelector('input[name=mode]:checked').value;
  try{
    const text = await file.text();
    const backup = JSON.parse(text);
    const data = await api('/api/backup/restore', {method:'POST', body: JSON.stringify({backup, mode})});
    status.style.color='var(--online)';
    status.textContent = 'انجام شد: '+data.counters.configs+' کانفیگ، '+data.counters.admins+' ادمین، '+data.counters.members+' عضو';
    loadConfigs(); loadStats();
  }catch(e){ status.style.color='var(--danger)'; status.textContent = e.message; }
  finally{ _restoring = false; }
}

window.addEventListener('unhandledrejection', (e) => {
  const msg = (e && e.reason && e.reason.message) ? e.reason.message : 'خطای نامشخص';
  toast(String(msg), 'err');
});

loadStats(); loadConfigs();

setInterval(()=>{ if(!document.hidden){ loadStats().catch(()=>{}); loadConfigs().catch(()=>{}); } }, 20000);
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden){ loadStats().catch(()=>{}); loadConfigs().catch(()=>{}); } });
</script>
</body>
</html>`;
}
