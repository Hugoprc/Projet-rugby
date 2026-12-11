export default function Home() {
  return (
    <!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>XV FANTASY — Figma UI/UX Mockup</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    body {
      font-family: 'Inter', sans-serif;
      background-color: #080E1A;
      color: #F8FAFC;
    }
    .rugby-pitch {
      background: repeating-linear-gradient(
        to bottom,
        #155734 0px,
        #155734 38px,
        #19663D 38px,
        #19663D 76px
      );
    }
    button { cursor: pointer; }
    button:focus-visible, input:focus-visible { outline: 2px solid #10B981; outline-offset: 2px; }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { scrollbar-width: none; }
    .phone { transition: box-shadow .3s ease, transform .3s ease; }
    .phone.flash { box-shadow: 0 0 0 4px rgba(16,185,129,.55), 0 25px 50px -12px rgba(0,0,0,.6); transform: translateY(-4px); }
    .pop { animation: pop .45s ease; }
    @keyframes pop { 0% { transform: scale(1); } 40% { transform: scale(1.12); } 100% { transform: scale(1); } }
    .slide-in { animation: slideIn .25s ease; }
    @keyframes slideIn { from { transform: translateY(100%); } to { transform: translateY(0); } }
    .fade-in { animation: fadeIn .3s ease; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes blink { 50% { opacity: .35; } }
    .blink { animation: blink 1.2s infinite; }
    .flip-in { animation: flipIn .45s ease; }
    @keyframes flipIn { from { transform: perspective(600px) rotateY(90deg); opacity: .2; } to { transform: perspective(600px) rotateY(0); opacity: 1; } }
    .glow-gold > div:first-child { box-shadow: 0 0 24px 4px rgba(245,158,11,.55); }
  </style>
</head>
<body class="p-12 min-w-[1800px]">

  <!-- HEADER DU CANEVAS FIGMA -->
  <div class="flex items-center justify-between mb-10 pb-6 border-b border-slate-800">
    <div>
      <h1 class="text-2xl font-extrabold tracking-tight text-white">XV FANTASY — Rugby Manager & Packs de cartes</h1>
      <p class="text-sm text-slate-400 mt-1">Figma UI/UX Mockup • Mobile App (390×844) • v1.2 Design System</p>
    </div>
    <div class="flex gap-3">
      <span class="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-emerald-400">#10B981 Neon Emerald</span>
      <span class="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-slate-300">#0F172A Deep Navy</span>
      <span class="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-amber-400">#F59E0B Captain Gold</span>
    </div>
  </div>

  <!-- GRILLE DES 4 ÉCRANS -->
  <div class="flex gap-12 items-start">

    <!-- =========================================================
         ÉCRAN 1 : ACCUEIL / DASHBOARD
    ========================================================== -->
    <div class="flex flex-col items-center">
      <div id="phone-dash" class="phone w-[390px] h-[844px] bg-[#0F172A] rounded-[44px] border-[6px] border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden relative">

        <div class="px-7 pt-4 pb-2 flex justify-between items-center text-xs font-semibold text-white">
          <span data-clock>9:41</span>
          <div class="w-24 h-5 bg-black rounded-full"></div>
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-2.5 bg-white rounded-xs inline-block"></span>
            <span class="w-4 h-2.5 bg-white rounded-xs inline-block"></span>
          </div>
        </div>

        <div class="px-5 flex-1 flex flex-col gap-4 overflow-hidden">
          <div class="flex items-center justify-between pt-1">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-300 flex items-center justify-center font-bold text-slate-950 text-sm">AR</div>
              <span class="font-bold text-sm text-white">Arnaud</span>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" data-nav="mercato" class="px-3 py-1.5 rounded-full bg-slate-800/90 border border-amber-500/30 flex items-center gap-1.5 hover:border-amber-400/70 transition" aria-label="Voir la boutique de packs">
                <span id="dash-wallet-dot" class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span id="dash-wallet" class="text-xs font-bold text-emerald-300">2 500 ◆</span>
              </button>
              <button type="button" id="notif-btn" class="px-2.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-bold text-slate-300 hover:border-slate-500 transition" aria-label="Notifications">0</button>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-slate-800 to-slate-800 border border-amber-500/40 text-center">
            <p class="text-xs font-extrabold tracking-wider text-white uppercase">JOURNÉE 14 — TOP 14</p>
            <p class="text-xs font-medium text-amber-400 mt-1">Fin des compositions dans <span id="countdown" class="font-bold tabular-nums">1j 04h 22m</span></p>
          </div>

          <button type="button" data-toast="Ligue des Copains : 4e sur 24 — 38 pts du leader" class="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex items-center justify-between text-left hover:bg-slate-800 hover:border-slate-600 transition">
            <div>
              <p class="text-[11px] font-medium text-slate-400">Classement en direct</p>
              <p class="text-base font-bold text-white mt-0.5">4e / 24 • <span class="text-slate-300 font-semibold">Ligue des Copains</span></p>
            </div>
            <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
          </button>

          <button type="button" data-nav="live" class="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex items-center justify-between text-left hover:bg-slate-800 hover:border-slate-600 transition">
            <div>
              <p class="text-[11px] font-medium text-slate-400">Points Journée 14</p>
              <p class="text-xl font-extrabold text-emerald-400 mt-0.5"><span id="dash-points">142</span> pts</p>
            </div>
            <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>
          </button>

          <div>
            <p class="text-xs font-bold text-slate-300 mb-2.5">Matchs de la journée</p>
            <div class="grid grid-cols-2 gap-3">
              <button type="button" data-match="ST vs UBB" class="match-card p-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex flex-col items-center hover:border-slate-500 transition">
                <div class="flex items-center gap-2.5 my-1">
                  <span class="w-8 h-8 rounded-full bg-red-950 border border-red-500 text-[10px] font-extrabold text-red-400 flex items-center justify-center">ST</span>
                  <span class="text-[10px] font-bold text-slate-500">VS</span>
                  <span class="w-8 h-8 rounded-full bg-rose-950 border border-rose-400 text-[10px] font-extrabold text-rose-300 flex items-center justify-center">UBB</span>
                </div>
                <p class="text-xs font-bold text-white mt-1.5">ST vs UBB</p>
                <p class="text-[10px] text-emerald-400 font-medium mt-0.5">Sam. 15:00</p>
              </button>

              <button type="button" data-match="ASM vs RCT" class="match-card p-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex flex-col items-center hover:border-slate-500 transition">
                <div class="flex items-center gap-2.5 my-1">
                  <span class="w-8 h-8 rounded-full bg-amber-950 border border-amber-400 text-[10px] font-extrabold text-amber-300 flex items-center justify-center">ASM</span>
                  <span class="text-[10px] font-bold text-slate-500">VS</span>
                  <span class="w-8 h-8 rounded-full bg-red-950 border border-red-600 text-[10px] font-extrabold text-red-400 flex items-center justify-center">RCT</span>
                </div>
                <p class="text-xs font-bold text-white mt-1.5">ASM vs RCT</p>
                <p class="text-[10px] text-slate-400 font-medium mt-0.5">Sam. 17:00</p>
              </button>
            </div>
          </div>

          <div>
            <p class="text-xs font-bold text-slate-300 mb-2.5">Actions rapides</p>
            <div class="grid grid-cols-4 gap-2">
              <button type="button" data-nav="xv" class="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5 hover:border-sky-500/60 transition">
                <div class="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs">XV</div>
                <span class="text-[10px] font-medium text-slate-300">Mon XV</span>
              </button>
              <button type="button" data-nav="mercato" class="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5 hover:border-emerald-500/60 transition">
                <div class="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">▣</div>
                <span class="text-[10px] font-medium text-slate-300">Packs</span>
              </button>
              <button type="button" data-nav="live" class="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5 hover:border-rose-500/60 transition">
                <div class="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs">●</div>
                <span class="text-[10px] font-medium text-slate-300">Live</span>
              </button>
              <button type="button" data-nav="ligues" class="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5 hover:border-amber-500/60 transition">
                <div class="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">★</div>
                <span class="text-[10px] font-medium text-slate-300">Ligues</span>
              </button>
            </div>
          </div>
        </div>

        <nav class="px-6 py-3.5 bg-slate-900/95 border-t border-slate-800 flex justify-between items-center text-[10px] font-semibold" aria-label="Navigation">
          <button type="button" data-nav="dash" class="flex flex-col items-center gap-1 text-emerald-400" aria-current="page">
            <span class="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center">⌂</span>
            <span>Accueil</span>
          </button>
          <button type="button" data-nav="mercato" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">▣</span>
            <span>Packs</span>
          </button>
          <button type="button" data-nav="live" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">⏱</span>
            <span>Live Match</span>
          </button>
          <button type="button" data-nav="ligues" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">🏆</span>
            <span>Ligues</span>
          </button>
        </nav>
      </div>
      <span class="mt-4 text-xs font-bold tracking-wider text-slate-400 uppercase">ACCUEIL / DASHBOARD</span>
    </div>

    <!-- =========================================================
         ÉCRAN 2 : MON XV (COMPOSITION TERRAIN)
    ========================================================== -->
    <div class="flex flex-col items-center">
      <div id="phone-xv" class="phone w-[390px] h-[844px] bg-[#0F172A] rounded-[44px] border-[6px] border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden relative">

        <div class="px-7 pt-4 pb-2 flex justify-between items-center text-xs font-semibold text-white">
          <span data-clock>9:41</span>
          <div class="w-24 h-5 bg-black rounded-full"></div>
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-2.5 bg-white rounded-xs inline-block"></span>
            <span class="w-4 h-2.5 bg-white rounded-xs inline-block"></span>
          </div>
        </div>

        <div class="px-5 flex items-center justify-between">
          <button type="button" data-nav="dash" class="text-slate-400 text-lg font-bold hover:text-white transition" aria-label="Retour">‹</button>
          <div class="text-center">
            <h2 class="text-sm font-extrabold text-white">MON XV • J14</h2>
            <p id="xv-sub" class="text-[11px] font-medium text-emerald-400">Ligue Gratuite</p>
          </div>
          <button type="button" data-toast="Alignez 8 cartes de votre collection : pilier, talonneur, 2e ligne, 3e ligne, 9, 10, centre et ailier/arrière. Plus la carte est rare, plus son score est élevé. Capitaine x2." class="w-6 h-6 rounded-full border border-slate-600 text-slate-400 text-xs flex items-center justify-center hover:text-white hover:border-slate-400 transition" aria-label="Aide">?</button>
        </div>

        <div class="mx-5 mt-3 flex items-center gap-3">
          <div class="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden" role="progressbar" aria-label="Postes pourvus" aria-valuemin="0" aria-valuemax="8">
            <div id="xv-bar" class="h-full rounded-full bg-emerald-500 transition-all" style="width:100%"></div>
          </div>
          <span id="xv-count" class="text-[11px] font-bold text-slate-300 tabular-nums">8/8 postes</span>
        </div>

        <div id="pitch" class="mx-4 my-3 flex-1 rounded-2xl rugby-pitch border-2 border-white/25 relative flex flex-col justify-between py-3 px-2 overflow-hidden">
          <div class="absolute inset-x-0 top-1/2 border-t border-dashed border-white/40"></div>
          <div class="absolute inset-x-0 top-1/4 border-t border-white/20"></div>
          <div class="absolute inset-x-0 bottom-1/4 border-t border-white/20"></div>
        </div>

        <div class="px-5 mb-2">
          <button type="button" id="validate-xv" class="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs tracking-wide shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition">
            Valider mes 8 cartes
          </button>
        </div>

        <nav class="px-6 py-3.5 bg-slate-900/95 border-t border-slate-800 flex justify-between items-center text-[10px] font-semibold" aria-label="Navigation">
          <button type="button" data-nav="xv" class="flex flex-col items-center gap-1 text-emerald-400" aria-current="page">
            <span class="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center">XV</span>
            <span>Mon XV</span>
          </button>
          <button type="button" data-nav="mercato" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">▣</span>
            <span>Packs</span>
          </button>
          <button type="button" data-nav="live" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">⏱</span>
            <span>Live Match</span>
          </button>
          <button type="button" data-nav="ligues" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">🏆</span>
            <span>Ligues</span>
          </button>
        </nav>

        <!-- Fiche joueur (bottom sheet) -->
        <div id="sheet-overlay" class="absolute inset-0 z-40 bg-slate-950/70 hidden"></div>
        <div id="sheet" class="absolute inset-x-0 bottom-0 z-50 hidden rounded-t-3xl bg-slate-900 border-t border-slate-700 px-5 pt-3 pb-6" role="dialog" aria-modal="true" aria-labelledby="sheet-name">
          <div class="mx-auto w-10 h-1 rounded-full bg-slate-700 mb-4"></div>
          <div class="flex items-center gap-3">
            <div id="sheet-avatar" class="w-12 h-12 rounded-full bg-slate-800 border-2 flex items-center justify-center text-xs font-extrabold text-white"></div>
            <div class="flex-1">
              <p id="sheet-name" class="text-sm font-extrabold text-white"></p>
              <p id="sheet-meta" class="text-[11px] text-slate-400"></p>
            </div>
            <p id="sheet-price" class="text-sm font-extrabold text-emerald-400"></p>
          </div>
          <div class="grid grid-cols-3 gap-2 mt-4 text-center">
            <div class="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <p class="text-[10px] text-slate-400">Forme</p>
              <p id="sheet-form" class="text-xs font-bold text-amber-400"></p>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <p class="text-[10px] text-slate-400">Pts / match</p>
              <p id="sheet-avg" class="text-xs font-bold text-white"></p>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <p class="text-[10px] text-slate-400">Rareté</p>
              <p id="sheet-own" class="text-xs font-bold text-white"></p>
            </div>
          </div>
          <div class="flex gap-2 mt-4">
            <button type="button" id="sheet-close" class="flex-1 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold hover:bg-slate-700 transition">Fermer</button>
            <button type="button" id="sheet-replace" class="flex-1 py-2.5 rounded-xl bg-slate-800 border border-emerald-500/50 text-emerald-400 text-xs font-bold hover:bg-slate-700 transition">Changer</button>
            <button type="button" id="sheet-captain" class="flex-1 py-2.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold hover:bg-amber-300 transition">Nommer capitaine</button>
          </div>
        </div>

        <!-- Sélecteur de carte (bottom sheet) -->
        <div id="picker" class="absolute inset-x-0 bottom-0 z-50 hidden max-h-[72%] flex-col rounded-t-3xl bg-slate-900 border-t border-slate-700 px-5 pt-3 pb-6" role="dialog" aria-modal="true" aria-labelledby="picker-title">
          <div class="mx-auto w-10 h-1 rounded-full bg-slate-700 mb-4 shrink-0"></div>
          <div class="flex items-center justify-between shrink-0">
            <p id="picker-title" class="text-sm font-extrabold text-white"></p>
            <button type="button" id="picker-close" class="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold hover:bg-slate-700 transition" aria-label="Fermer">✕</button>
          </div>
          <p id="picker-sub" class="text-[11px] text-slate-400 mt-0.5 shrink-0"></p>
          <div id="picker-list" class="mt-3 flex flex-col gap-2 overflow-y-auto no-scrollbar"></div>
        </div>
      </div>
      <span class="mt-4 text-xs font-bold tracking-wider text-slate-400 uppercase">MON XV (COMPOSITION)</span>
    </div>

    <!-- =========================================================
         ÉCRAN 3 : BOUTIQUE DE PACKS & COLLECTION
    ========================================================== -->
    <div class="flex flex-col items-center">
      <div id="phone-mercato" class="phone w-[390px] h-[844px] bg-[#0F172A] rounded-[44px] border-[6px] border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden relative">

        <div class="px-7 pt-4 pb-2 flex justify-between items-center text-xs font-semibold text-white">
          <span data-clock>9:41</span>
          <div class="w-24 h-5 bg-black rounded-full"></div>
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-2.5 bg-white rounded-xs inline-block"></span>
            <span class="w-4 h-2.5 bg-white rounded-xs inline-block"></span>
          </div>
        </div>

        <div class="px-5 flex-1 flex flex-col gap-3 overflow-hidden">
          <div class="flex items-center justify-between">
            <button type="button" data-nav="dash" class="text-slate-400 text-lg font-bold hover:text-white transition" aria-label="Retour">‹</button>
            <h2 class="text-sm font-extrabold text-white tracking-wide">BOUTIQUE</h2>
            <div class="text-right">
              <p id="shop-wallet" class="text-xs font-extrabold text-emerald-400 tabular-nums">2 500</p>
              <p id="shop-wallet-label" class="text-[9px] text-slate-400">jetons</p>
            </div>
          </div>

          <div class="p-1 rounded-xl bg-slate-800/90 grid grid-cols-2 text-[11px] font-bold" role="tablist" aria-label="Mode de jeu">
            <button type="button" role="tab" data-mode="free" class="py-2 rounded-lg text-center transition">Gratuit • Jetons</button>
            <button type="button" role="tab" data-mode="pro" class="py-2 rounded-lg text-center transition">Pro • Argent réel</button>
          </div>

          <div class="flex gap-5 border-b border-slate-800 text-xs font-bold" role="tablist" aria-label="Section">
            <button type="button" role="tab" data-shop-tab="packs" class="pb-2 -mb-px border-b-2 transition">Packs</button>
            <button type="button" role="tab" data-shop-tab="coll" class="pb-2 -mb-px border-b-2 transition">Ma collection <span id="coll-count" class="ml-0.5 px-1.5 rounded-full bg-slate-800 text-[10px]">0</span></button>
          </div>

          <div id="shop-packs" class="flex-1 flex flex-col gap-2.5 overflow-hidden">
            <div id="shop-banner"></div>
            <div id="pack-list" class="flex flex-col gap-2.5 overflow-y-auto no-scrollbar pb-2"></div>
          </div>

          <div id="shop-coll" class="flex-1 flex flex-col gap-2.5 overflow-hidden hidden">
            <div id="c-filters" class="flex gap-1.5 overflow-x-auto no-scrollbar text-[11px] font-bold shrink-0"></div>
            <p id="c-meta" class="text-[11px] text-slate-400"></p>
            <div id="c-grid" class="grid grid-cols-3 gap-2.5 overflow-y-auto no-scrollbar pb-2 pt-1.5 content-start"></div>
          </div>

          <p id="shop-legal" class="text-[9px] leading-snug text-slate-500 text-center pb-1"></p>
        </div>

        <nav class="px-6 py-3.5 bg-slate-900/95 border-t border-slate-800 flex justify-between items-center text-[10px] font-semibold" aria-label="Navigation">
          <button type="button" data-nav="xv" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">XV</span>
            <span>Mon XV</span>
          </button>
          <button type="button" data-nav="mercato" class="flex flex-col items-center gap-1 text-emerald-400" aria-current="page">
            <span class="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center">▣</span>
            <span>Packs</span>
          </button>
          <button type="button" data-nav="live" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">⏱</span>
            <span>Live Match</span>
          </button>
          <button type="button" data-nav="ligues" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">🏆</span>
            <span>Ligues</span>
          </button>
        </nav>

        <!-- Confirmation d'achat (mode Pro) -->
        <div id="shop-overlay" class="absolute inset-0 z-40 bg-slate-950/70 hidden"></div>
        <div id="confirm" class="absolute inset-x-0 bottom-0 z-50 hidden rounded-t-3xl bg-slate-900 border-t border-amber-500/40 px-5 pt-3 pb-6" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div class="mx-auto w-10 h-1 rounded-full bg-slate-700 mb-4"></div>
          <p class="text-[10px] font-bold tracking-wider text-amber-400 uppercase">Argent réel</p>
          <h3 id="confirm-title" class="text-base font-extrabold text-white mt-0.5">Confirmer l'achat</h3>
          <div class="mt-3 p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col gap-1.5 text-xs">
            <div class="flex justify-between"><span class="text-slate-400">Pack</span><span id="confirm-pack" class="font-bold text-white"></span></div>
            <div class="flex justify-between"><span class="text-slate-400">Prix</span><span id="confirm-price" class="font-bold text-amber-300"></span></div>
            <div class="flex justify-between"><span class="text-slate-400">Solde après achat</span><span id="confirm-after" class="font-bold text-white"></span></div>
            <div class="flex justify-between"><span class="text-slate-400">Limite du jour</span><span id="confirm-limit" class="font-bold text-white"></span></div>
          </div>
          <p class="mt-3 text-[10px] leading-relaxed text-slate-400">Paiement simulé dans cette maquette. Réservé aux 18 ans et plus. Les probabilités de chaque rareté sont affichées sur le pack.</p>
          <div class="flex gap-2 mt-4">
            <button type="button" id="confirm-cancel" class="flex-1 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold hover:bg-slate-700 transition">Annuler</button>
            <button type="button" id="confirm-pay" class="flex-1 py-2.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold hover:bg-amber-300 transition">Payer</button>
          </div>
        </div>

        <!-- Ouverture de pack -->
        <div id="opening" class="absolute inset-0 z-[55] hidden bg-slate-950/95 flex-col items-center px-5 pt-14 pb-8" role="dialog" aria-modal="true" aria-labelledby="opening-title">
          <p id="opening-mode" class="text-[10px] font-bold tracking-wider text-slate-400 uppercase"></p>
          <h3 id="opening-title" class="text-lg font-black text-white mt-1"></h3>
          <p id="opening-hint" class="text-[11px] text-slate-400 mt-1 text-center" aria-live="polite">Touchez une carte pour la révéler</p>
          <div id="opening-cards" class="mt-6 w-full flex flex-wrap justify-center gap-3"></div>
          <div class="mt-auto w-full flex gap-2">
            <button type="button" id="opening-reveal" class="flex-1 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold hover:bg-slate-700 transition">Tout révéler</button>
            <button type="button" id="opening-done" class="flex-1 py-3 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold hover:bg-emerald-400 transition">Voir ma collection</button>
          </div>
        </div>
      </div>
      <span class="mt-4 text-xs font-bold tracking-wider text-slate-400 uppercase">BOUTIQUE DE PACKS & COLLECTION</span>
    </div>

    <!-- =========================================================
         ÉCRAN 4 : LIVE MATCH CENTER
    ========================================================== -->
    <div class="flex flex-col items-center">
      <div id="phone-live" class="phone w-[390px] h-[844px] bg-[#0F172A] rounded-[44px] border-[6px] border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden relative">

        <div class="px-7 pt-4 pb-2 flex justify-between items-center text-xs font-semibold text-white">
          <span data-clock>9:41</span>
          <div class="w-24 h-5 bg-black rounded-full"></div>
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-2.5 bg-white rounded-xs inline-block"></span>
            <span class="w-4 h-2.5 bg-white rounded-xs inline-block"></span>
          </div>
        </div>

        <div class="px-5 flex-1 flex flex-col gap-3.5 overflow-hidden">
          <div class="flex items-center justify-between">
            <button type="button" data-nav="dash" class="text-slate-400 text-lg font-bold hover:text-white transition" aria-label="Retour">‹</button>
            <div class="text-center">
              <h2 class="text-sm font-extrabold text-white">LIVE SCORE — J14</h2>
              <button type="button" id="live-status" class="text-[10px] font-bold text-rose-500 tracking-wider" aria-label="Mettre en pause ou relancer le direct">● EN DIRECT</button>
            </div>
            <button type="button" data-toast="Essai +10 • Passe déc. +4 • Franchissement +3 • Grattage +3 • Plaquage +1. Capitaine x2." class="w-6 h-6 rounded-full border border-slate-600 text-slate-400 text-xs flex items-center justify-center hover:text-white hover:border-slate-400 transition" aria-label="Barème des points">?</button>
          </div>

          <div class="py-4 rounded-2xl bg-gradient-to-b from-emerald-500/15 to-slate-800/60 border border-emerald-500/30 text-center">
            <p class="text-xs font-medium text-slate-300">Points en direct <span id="live-minute" class="text-slate-500">• 68'</span></p>
            <p class="text-4xl font-black text-emerald-400 mt-1 tracking-tight"><span id="live-total" class="inline-block">214</span> PTS ↑</p>
          </div>

          <div id="live-alert" class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-3" aria-live="polite"></div>

          <div class="flex flex-col gap-2.5 overflow-hidden">
            <div id="live-list" class="flex flex-col gap-2.5"></div>

            <button type="button" data-nav="dash" class="p-3.5 rounded-2xl bg-slate-800/90 border border-amber-500/30 flex items-center justify-between mt-1 text-left hover:border-amber-400/60 transition">
              <div class="flex items-center gap-2.5">
                <span class="text-amber-400 text-sm">★</span>
                <div>
                  <p class="text-xs font-bold text-white">Classement Live : <span id="live-gain" class="text-emerald-400">+3 places</span></p>
                  <p class="text-[10px] text-slate-400">(<span id="live-rank">245</span>e classement général)</p>
                </div>
              </div>
              <span class="text-slate-400 font-bold">›</span>
            </button>
          </div>
        </div>

        <nav class="px-6 py-3.5 bg-slate-900/95 border-t border-slate-800 flex justify-between items-center text-[10px] font-semibold" aria-label="Navigation">
          <button type="button" data-nav="xv" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">XV</span>
            <span>Mon XV</span>
          </button>
          <button type="button" data-nav="mercato" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">▣</span>
            <span>Packs</span>
          </button>
          <button type="button" data-nav="live" class="flex flex-col items-center gap-1 text-emerald-400" aria-current="page">
            <span class="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center">●</span>
            <span>Live</span>
          </button>
          <button type="button" data-nav="ligues" class="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition">
            <span class="w-5 h-5 flex items-center justify-center">🏆</span>
            <span>Ligues</span>
          </button>
        </nav>
      </div>
      <span class="mt-4 text-xs font-bold tracking-wider text-slate-400 uppercase">LIVE MATCH CENTER</span>
    </div>

  </div>

  <script>
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const fmt = (n) => n.toFixed(1) + ' M€';

    /* ---------- Toasts ---------- */
    function toast(phone, msg, tone = 'emerald') {
      $$('.toast', phone).forEach((t) => t.remove());
      const t = document.createElement('div');
      const border = tone === 'rose' ? 'border-rose-500/50' : tone === 'amber' ? 'border-amber-500/50' : 'border-emerald-500/50';
      t.className = `toast fade-in absolute top-12 left-4 right-4 z-[60] px-3.5 py-2.5 rounded-xl bg-slate-950/95 border ${border} text-[11px] font-semibold text-white text-center shadow-xl`;
      t.setAttribute('role', 'status');
      t.textContent = msg;
      phone.appendChild(t);
      setTimeout(() => t.remove(), 2600);
    }

    /* ---------- Navigation entre écrans ---------- */
    const phones = { dash: $('#phone-dash'), xv: $('#phone-xv'), mercato: $('#phone-mercato'), live: $('#phone-live') };
    function goTo(key, from) {
      if (key === 'ligues') { toast(from, 'Les ligues arrivent bientôt', 'amber'); return; }
      const target = phones[key];
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      target.classList.remove('flash');
      void target.offsetWidth;
      target.classList.add('flash');
      setTimeout(() => target.classList.remove('flash'), 900);
    }
    document.addEventListener('click', (e) => {
      const nav = e.target.closest('[data-nav]');
      if (nav) { goTo(nav.dataset.nav, nav.closest('.phone')); return; }
      const tip = e.target.closest('[data-toast]');
      if (tip) toast(tip.closest('.phone'), tip.dataset.toast);
    });

    /* ---------- Horloge + compte à rebours ---------- */
    function tickClock() {
      const d = new Date();
      const s = d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0');
      $$('[data-clock]').forEach((c) => (c.textContent = s));
    }
    let remaining = (1 * 24 + 4) * 3600 + 22 * 60;
    function tickCountdown() {
      remaining = Math.max(0, remaining - 1);
      const d = Math.floor(remaining / 86400);
      const h = Math.floor((remaining % 86400) / 3600);
      const m = Math.floor((remaining % 3600) / 60);
      const s = remaining % 60;
      $('#countdown').textContent = `${d}j ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
    }
    tickClock(); tickCountdown();
    setInterval(() => { tickClock(); tickCountdown(); }, 1000);

    let notifs = 0;
    $('#notif-btn').addEventListener('click', () => {
      toast(phones.dash, notifs ? `${notifs} nouvelle(s) action(s) en direct` : 'Aucune notification');
      notifs = 0; $('#notif-btn').textContent = '0';
    });
    $$('.match-card').forEach((card) => card.addEventListener('click', () => {
      const on = card.classList.toggle('border-emerald-500/70');
      card.classList.toggle('border-slate-700/70', !on);
      toast(phones.dash, on ? `Rappel activé : ${card.dataset.match}` : `Rappel retiré : ${card.dataset.match}`);
    }));

    /* ---------- CARTES, RARETÉS & PACKS ---------- */
    const slots = [
      { key: 'pil', label: 'Pilier', chip: 'Piliers' },
      { key: 'tal', label: 'Talonneur', chip: 'Talonneurs' },
      { key: 'l2', label: '2e ligne', chip: '2e ligne' },
      { key: 'l3', label: '3e ligne', chip: '3e ligne' },
      { key: 'm9', label: 'Demi de mêlée', short: '9', chip: '9' },
      { key: 'o10', label: 'Ouvreur', short: '10', chip: '10' },
      { key: 'cen', label: 'Centre', chip: 'Centres' },
      { key: 'aa', label: 'Ailier / Arrière', short: 'Ail. / Arr.', chip: 'Ailiers / Arr.' },
    ];
    const slotOf = (k) => slots.find((s) => s.key === k);
    const rows = [['pil', 'tal'], ['l2', 'l3'], ['m9', 'o10'], ['cen', 'aa']];

    const players = [
      { id: 'CB', ab: 'BAI', name: 'Cyril Baille', club: 'ST', pos: 'Pilier gauche', slot: 'pil', form: 7.6, avg: 14 },
      { id: 'UA', ab: 'ATO', name: 'Uini Atonio', club: 'SR', pos: 'Pilier droit', slot: 'pil', form: 7.1, avg: 12 },
      { id: 'JG', ab: 'GRO', name: 'Jean-Baptiste Gros', club: 'RCT', pos: 'Pilier gauche', slot: 'pil', form: 7.3, avg: 13 },
      { id: 'PM', ab: 'MAU', name: 'Peato Mauvaka', club: 'ST', pos: 'Talonneur', slot: 'tal', form: 7.8, avg: 15 },
      { id: 'JM', ab: 'MAR', name: 'Julien Marchand', club: 'ST', pos: 'Talonneur', slot: 'tal', form: 7.2, avg: 11 },
      { id: 'TF', ab: 'FLA', name: 'Thibaud Flament', club: 'ST', pos: 'Deuxième ligne', slot: 'l2', form: 8.0, avg: 17 },
      { id: 'CW', ab: 'WOK', name: 'Cameron Woki', club: 'R92', pos: 'Deuxième ligne', slot: 'l2', form: 7.5, avg: 15 },
      { id: 'TM', ab: 'MEA', name: 'Thomas Meafou', club: 'ST', pos: 'Deuxième ligne', slot: 'l2', form: 7.5, avg: 12 },
      { id: 'GA', ab: 'ALD', name: 'Grégory Alldritt', club: 'SR', pos: 'Troisième ligne centre', slot: 'l3', form: 8.4, avg: 19 },
      { id: 'CO', ab: 'OLL', name: 'Charles Ollivon', club: 'RCT', pos: 'Troisième ligne aile', slot: 'l3', form: 7.7, avg: 16 },
      { id: 'FC', ab: 'CRO', name: 'François Cros', club: 'ST', pos: 'Troisième ligne aile', slot: 'l3', form: 7.4, avg: 14 },
      { id: 'AD', ab: 'DUP', name: 'Antoine Dupont', club: 'ST', pos: 'Demi de mêlée (9)', slot: 'm9', form: 8.8, avg: 24 },
      { id: 'NL', ab: 'LEG', name: 'Nolann Le Garrec', club: 'R92', pos: 'Demi de mêlée (9)', slot: 'm9', form: 7.7, avg: 13 },
      { id: 'MJ', ab: 'JAL', name: 'Matthieu Jalibert', club: 'UBB', pos: 'Ouvreur (10)', slot: 'o10', form: 8.1, avg: 20 },
      { id: 'RN', ab: 'NTA', name: 'Romain Ntamack', club: 'ST', pos: 'Ouvreur (10)', slot: 'o10', form: 7.9, avg: 18 },
      { id: 'JD', ab: 'DAN', name: 'Jonathan Danty', club: 'SR', pos: 'Centre', slot: 'cen', form: 7.3, avg: 14 },
      { id: 'GF', ab: 'FIC', name: 'Gaël Fickou', club: 'R92', pos: 'Centre', slot: 'cen', form: 7.8, avg: 15 },
      { id: 'YM', ab: 'MOE', name: 'Yoram Moefana', club: 'UBB', pos: 'Centre', slot: 'cen', form: 6.9, avg: 10 },
      { id: 'DP', ab: 'PEN', name: 'Damian Penaud', club: 'UBB', pos: 'Ailier', slot: 'aa', form: 8.6, avg: 20 },
      { id: 'LB', ab: 'LBB', name: 'Louis Bielle-Biarrey', club: 'UBB', pos: 'Ailier', slot: 'aa', form: 8.3, avg: 18 },
      { id: 'TR', ab: 'RAM', name: 'Thomas Ramos', club: 'ST', pos: 'Arrière', slot: 'aa', form: 8.5, avg: 21 },
    ];
    const byPid = (id) => players.find((p) => p.id === id);
    const surname = (name) => name.slice(name.indexOf(' ') + 1);

    const RARITY_ORDER = ['commune', 'rare', 'super', 'unique'];
    const RARITIES = {
      commune: { label: 'Commune', short: 'C', bonus: 0, supply: 0, card: 'bg-slate-800 border-slate-500', text: 'text-slate-300', bar: 'bg-slate-400', ring: 'border-slate-400' },
      rare: { label: 'Rare', short: 'R', bonus: 8, supply: 100, card: 'bg-sky-950 border-sky-400', text: 'text-sky-300', bar: 'bg-sky-400', ring: 'border-sky-400' },
      super: { label: 'Super rare', short: 'SR', bonus: 15, supply: 10, card: 'bg-rose-950 border-rose-400', text: 'text-rose-300', bar: 'bg-rose-400', ring: 'border-rose-400' },
      unique: { label: 'Unique', short: 'U', bonus: 25, supply: 1, card: 'bg-amber-950 border-amber-400 shadow-lg shadow-amber-500/30', text: 'text-amber-300', bar: 'bg-amber-400', ring: 'border-amber-400' },
    };
    const rank = (r) => RARITY_ORDER.indexOf(r);

    const PACKS = [
      { id: 'decouverte', name: 'Pack Découverte', desc: 'Idéal pour compléter son XV', odds: { commune: 80, rare: 18, super: 2, unique: 0 }, price: { free: 500, pro: 2.99 }, tone: 'slate' },
      { id: 'club', name: 'Pack Club', desc: '1 Rare minimum garantie', guarantee: 'rare', odds: { commune: 55, rare: 35, super: 9, unique: 1 }, price: { free: 1500, pro: 7.99 }, tone: 'sky' },
      { id: 'elite', name: 'Pack Élite', desc: '1 Super rare minimum garantie', guarantee: 'super', odds: { commune: 20, rare: 50, super: 25, unique: 5 }, price: { free: 4000, pro: 19.99 }, tone: 'rose' },
      { id: 'legende', name: 'Pack Légende', desc: "Aucune commune • 15 % d'Unique", guarantee: 'super', odds: { commune: 0, rare: 40, super: 45, unique: 15 }, price: { free: 10000, pro: 49.99 }, tone: 'amber' },
    ];
    const packTone = {
      slate: 'bg-slate-700 border-slate-400 text-slate-100',
      sky: 'bg-sky-900 border-sky-400 text-sky-200',
      rose: 'bg-rose-900 border-rose-400 text-rose-200',
      amber: 'bg-amber-900 border-amber-400 text-amber-200',
    };
    const packById = (id) => PACKS.find((p) => p.id === id);

    let uidSeq = 1;
    function makeCard(pid, rarity, m) {
      const sup = RARITIES[rarity].supply;
      return { uid: 'c' + uidSeq++, pid, rarity, mode: m, serial: sup ? `${1 + Math.floor(Math.random() * sup)}/${sup}` : '', isNew: true };
    }
    const score = (c) => Math.min(100, Math.round(byPid(c.pid).form * 8.5) + RARITIES[c.rarity].bonus);

    /* Deux univers séparés : chaque mode a son portefeuille, sa collection et son XV */
    const PRO_DAILY_LIMIT = 100;
    const state = {
      free: { wallet: 2500, cards: [], squad: {}, captain: null, dailyClaimed: false },
      pro: { wallet: 20, cards: [], squad: {}, captain: null, spentToday: 0 },
    };
    let mode = 'free';
    const S = () => state[mode];

    const starter = { pil: 'JG', tal: 'JM', l2: 'TM', l3: 'FC', m9: 'NL', o10: 'RN', cen: 'YM', aa: 'LB' };
    Object.entries(starter).forEach(([slot, pid]) => {
      const c = makeCard(pid, 'commune', 'free');
      c.isNew = false;
      state.free.cards.push(c);
      state.free.squad[slot] = c.uid;
    });
    state.free.captain = state.free.squad.m9;

    const euro = (n) => n.toFixed(2).replace('.', ',') + ' €';
    const tokens = (n) => n.toLocaleString('fr-FR');
    const walletText = () => (mode === 'free' ? tokens(state.free.wallet) : euro(state.pro.wallet));
    const priceText = (pack) => (mode === 'free' ? `${tokens(pack.price.free)} ◆` : euro(pack.price.pro));
    const cardByUid = (uid) => S().cards.find((c) => c.uid === uid);
    const holder = (key) => (S().squad[key] ? cardByUid(S().squad[key]) : null);
    const inXV = (c) => S().squad[byPid(c.pid).slot] === c.uid;
    const teamScore = () => slots.reduce((t, s) => t + (holder(s.key) ? score(holder(s.key)) : 0), 0);

    /* ---------- MON XV : 8 POSTES ---------- */
    let xvValidated = false;
    let selected = null;
    let pickerSlot = null;

    function playerToken(slot) {
      const tag = `<span class="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-emerald-200/90">${slot.short || slot.label}</span>`;
      const c = holder(slot.key);
      if (!c) {
        return `<button type="button" data-empty="${slot.key}" class="w-28 flex flex-col items-center hover:-translate-y-0.5 transition" aria-label="Choisir une carte au poste ${slot.label}">
          <div class="w-12 h-12 rounded-full border-2 border-dashed border-white/60 bg-slate-950/40 flex items-center justify-center text-lg font-bold text-white">+</div>
          <span class="mt-1 px-1.5 py-0.5 rounded bg-slate-950/80 text-[9px] font-bold text-emerald-300">Choisir</span>${tag}</button>`;
      }
      const p = byPid(c.pid);
      const R = RARITIES[c.rarity];
      const isCap = c.uid === S().captain;
      const ring = isCap ? 'border-amber-400 shadow-lg shadow-amber-500/30' : R.ring;
      const capBadge = isCap ? '<span class="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-amber-400 text-slate-950 font-black text-[9px] flex items-center justify-center">C</span>' : '';
      return `<button type="button" data-card="${c.uid}" class="w-28 flex flex-col items-center hover:-translate-y-0.5 transition" aria-label="${p.name}, carte ${R.label}, score ${score(c)}, ${slot.label}${isCap ? ', capitaine' : ''}">
        <div class="w-12 h-12 rounded-full bg-slate-900 border-2 ${ring} flex items-center justify-center text-[10px] font-extrabold text-white relative">${p.ab}${capBadge}</div>
        <span class="mt-1 text-[10px] font-bold text-white truncate max-w-full">${surname(p.name)}</span>
        <span class="px-1.5 py-0.5 rounded bg-slate-950/90 ${R.text} text-[9px] font-extrabold">${score(c)} • ${R.label}</span>${tag}</button>`;
    }
    function renderXV() {
      const pitch = $('#pitch');
      $$('.pitch-row', pitch).forEach((r) => r.remove());
      rows.forEach((keys) => {
        const div = document.createElement('div');
        div.className = 'pitch-row flex justify-around items-start z-10';
        div.innerHTML = keys.map((k) => playerToken(slotOf(k))).join('');
        pitch.appendChild(div);
      });
      const filled = slots.filter((s) => holder(s.key)).length;
      $('#xv-count').textContent = `${filled}/${slots.length} postes`;
      $('#xv-bar').style.width = `${(filled / slots.length) * 100}%`;
      $('#xv-bar').classList.toggle('bg-amber-400', filled < slots.length);
      $('#xv-bar').classList.toggle('bg-emerald-500', filled === slots.length);
      $('#xv-bar').parentElement.setAttribute('aria-valuenow', filled);
      const sub = $('#xv-sub');
      sub.textContent = `${mode === 'free' ? 'Ligue Gratuite' : 'Ligue Pro'} • Score équipe ${teamScore()}`;
      sub.classList.toggle('text-emerald-400', mode === 'free');
      sub.classList.toggle('text-amber-400', mode === 'pro');
    }
    function setSeg(btns, idx) {
      btns.forEach((b, i) => {
        const on = i === idx;
        b.classList.toggle('bg-emerald-500', on);
        b.classList.toggle('text-slate-950', on);
        b.classList.toggle('text-slate-400', !on);
        b.setAttribute('aria-selected', on);
      });
    }

    function showPanel(el) {
      $('#sheet-overlay').classList.remove('hidden');
      el.classList.remove('hidden');
      if (el.id === 'picker') el.classList.add('flex');
      el.classList.add('slide-in');
    }
    function openSheet(c) {
      selected = c;
      const p = byPid(c.pid);
      const R = RARITIES[c.rarity];
      const isCap = c.uid === S().captain;
      $('#sheet-avatar').textContent = p.ab;
      $('#sheet-avatar').className = `w-12 h-12 rounded-full bg-slate-800 border-2 ${isCap ? 'border-amber-400' : R.ring} flex items-center justify-center text-xs font-extrabold text-white`;
      $('#sheet-name').textContent = p.name;
      $('#sheet-meta').textContent = `${p.club} • ${p.pos}${isCap ? ' • Capitaine' : ''}`;
      $('#sheet-price').textContent = `${score(c)} pts`;
      $('#sheet-form').textContent = p.form.toFixed(1) + ' ★';
      $('#sheet-avg').textContent = p.avg + ' pts';
      $('#sheet-own').textContent = R.label + (c.serial ? ` ${c.serial}` : '');
      $('#sheet-own').className = `text-xs font-bold ${R.text}`;
      const capBtn = $('#sheet-captain');
      capBtn.disabled = isCap;
      capBtn.textContent = isCap ? 'Capitaine' : 'Capitaine x2';
      capBtn.classList.toggle('opacity-40', isCap);
      showPanel($('#sheet'));
      $('#sheet-close').focus();
    }
    function openPicker(key) {
      pickerSlot = key;
      const slot = slotOf(key);
      const owned = S().cards.filter((c) => byPid(c.pid).slot === key).sort((a, b) => score(b) - score(a));
      $('#picker-title').textContent = `Choisir : ${slot.label}`;
      $('#picker-sub').textContent = owned.length ? `${owned.length} carte${owned.length > 1 ? 's' : ''} dans votre collection ${mode === 'free' ? 'gratuite' : 'Pro'}` : `Aucune carte ${slot.label.toLowerCase()} dans votre collection ${mode === 'free' ? 'gratuite' : 'Pro'}`;
      const rowsHtml = owned.map((c) => {
        const p = byPid(c.pid);
        const R = RARITIES[c.rarity];
        const used = inXV(c);
        return `<button type="button" data-pick="${c.uid}" class="p-2.5 rounded-xl bg-slate-800/80 border ${used ? 'border-emerald-500/50' : 'border-slate-700'} flex items-center gap-3 text-left hover:border-slate-500 transition">
          <div class="w-10 h-12 rounded-lg border-2 ${R.card} flex items-center justify-center text-[10px] font-extrabold text-white shrink-0">${p.ab}</div>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-bold text-white truncate">${p.name}</p>
            <p class="text-[10px] text-slate-400">${p.club} • ${p.pos}</p>
            <p class="text-[10px] font-bold ${R.text}">${R.label}${c.serial ? ' • ' + c.serial : ''}</p>
          </div>
          <div class="text-right">
            <p class="text-sm font-black text-white">${score(c)}</p>
            <p class="text-[9px] font-bold ${used ? 'text-emerald-400' : 'text-slate-400'}">${used ? 'EN JEU' : 'ALIGNER'}</p>
          </div>
        </button>`;
      }).join('');
      $('#picker-list').innerHTML = rowsHtml + `<button type="button" data-picker-shop class="mt-1 py-2.5 rounded-xl border border-dashed border-emerald-500/50 text-emerald-400 text-xs font-bold hover:bg-emerald-500/10 transition">Obtenir plus de cartes • Ouvrir un pack</button>`;
      showPanel($('#picker'));
      $('#picker-close').focus();
    }
    function closeSheet() {
      $('#sheet-overlay').classList.add('hidden');
      ['#sheet', '#picker'].forEach((s) => { $(s).classList.add('hidden'); $(s).classList.remove('slide-in', 'flex'); });
      selected = null;
      pickerSlot = null;
    }
    function assignCard(c) {
      const slot = byPid(c.pid).slot;
      const prev = holder(slot);
      S().squad[slot] = c.uid;
      if (prev && S().captain === prev.uid) S().captain = c.uid;
      c.isNew = false;
      squadChanged();
      return prev;
    }
    phones.xv.addEventListener('click', (e) => {
      const card = e.target.closest('[data-card]');
      if (card) { openSheet(cardByUid(card.dataset.card)); return; }
      const empty = e.target.closest('[data-empty]');
      if (empty) { openPicker(empty.dataset.empty); return; }
      const pick = e.target.closest('[data-pick]');
      if (pick) {
        const c = cardByUid(pick.dataset.pick);
        if (inXV(c)) { closeSheet(); return; }
        const prev = assignCard(c);
        closeSheet();
        const p = byPid(c.pid);
        toast(phones.xv, prev ? `${surname(p.name)} (${RARITIES[c.rarity].label}) remplace ${surname(byPid(prev.pid).name)}` : `${p.name} aligné au poste ${slotOf(p.slot).label}`);
        return;
      }
      if (e.target.closest('[data-picker-shop]')) {
        const key = pickerSlot;
        closeSheet();
        shop.tab = 'packs';
        renderShop();
        goTo('mercato', phones.xv);
        toast(phones.mercato, `Ouvrez un pack pour trouver un ${slotOf(key).label.toLowerCase()}`);
      }
    });
    $('#sheet-overlay').addEventListener('click', closeSheet);
    $('#sheet-close').addEventListener('click', closeSheet);
    $('#picker-close').addEventListener('click', closeSheet);
    $('#sheet-replace').addEventListener('click', () => {
      if (!selected) return;
      const key = byPid(selected.pid).slot;
      closeSheet();
      openPicker(key);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!$('#sheet-overlay').classList.contains('hidden')) closeSheet();
      if (!$('#shop-overlay').classList.contains('hidden')) closeConfirm();
    });
    $('#sheet-captain').addEventListener('click', () => {
      if (!selected) return;
      S().captain = selected.uid;
      const name = byPid(selected.pid).name;
      closeSheet();
      renderXV();
      setValidated(false);
      toast(phones.xv, `${name} est votre nouveau capitaine (x2)`, 'amber');
    });
    function setValidated(v) {
      xvValidated = v;
      const b = $('#validate-xv');
      b.textContent = v ? 'Sélection validée ✓' : 'Valider mes 8 cartes';
      b.classList.toggle('bg-emerald-500', !v);
      b.classList.toggle('text-slate-950', !v);
      b.classList.toggle('bg-slate-800', v);
      b.classList.toggle('text-emerald-400', v);
    }
    $('#validate-xv').addEventListener('click', () => {
      if (xvValidated) { toast(phones.xv, 'Votre sélection est déjà validée pour la J14'); return; }
      const missing = slots.filter((s) => !holder(s.key));
      if (missing.length) {
        toast(phones.xv, `Il manque : ${missing.map((s) => s.label.toLowerCase()).join(', ')}`, 'rose');
        return;
      }
      if (!S().captain) { toast(phones.xv, 'Nommez un capitaine avant de valider', 'amber'); return; }
      setValidated(true);
      toast(phones.xv, `XV validé en ${mode === 'free' ? 'Ligue Gratuite' : 'Ligue Pro'} • Score ${teamScore()} • Capitaine : ${byPid(cardByUid(S().captain).pid).name}`);
    });

    /* ---------- BOUTIQUE ---------- */
    const shop = { tab: 'packs', filter: 'Tous', opening: null, revealed: 0, pending: null };
    const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

    function miniCard(c, { badge = true } = {}) {
      const p = byPid(c.pid);
      const R = RARITIES[c.rarity];
      const used = badge && inXV(c);
      return `<div class="relative w-full rounded-xl border-2 ${R.card} px-1.5 pt-1.5 pb-2 flex flex-col items-center text-center">
        ${badge && c.isNew ? '<span class="absolute -top-2 -right-1.5 px-1 rounded bg-emerald-500 text-slate-950 text-[8px] font-black">NEW</span>' : ''}
        <div class="w-full flex justify-between items-center">
          <span class="text-[11px] font-black text-white">${score(c)}</span>
          <span class="text-[8px] font-bold ${R.text}">${R.short}</span>
        </div>
        <div class="w-10 h-10 rounded-full bg-slate-950/60 border ${R.ring} flex items-center justify-center text-[9px] font-extrabold text-white mt-0.5">${p.ab}</div>
        <p class="mt-1 text-[10px] font-bold text-white truncate w-full">${surname(p.name)}</p>
        <p class="text-[8px] text-slate-400 uppercase">${p.club} • ${slotOf(p.slot).short || slotOf(p.slot).label}</p>
        <p class="mt-1 text-[8px] font-bold ${R.text}">${R.label}${c.serial ? ' ' + c.serial : ''}</p>
        ${used ? '<p class="text-[8px] font-bold text-emerald-400">EN JEU</p>' : ''}
      </div>`;
    }

    function renderShop() {
      const pro = mode === 'pro';
      $('#shop-wallet').textContent = walletText();
      $('#shop-wallet').className = `text-xs font-extrabold tabular-nums ${pro ? 'text-amber-300' : 'text-emerald-400'}`;
      $('#shop-wallet-label').textContent = pro ? 'solde réel' : 'jetons';
      $$('[data-mode]').forEach((b) => {
        const on = b.dataset.mode === mode;
        b.className = `py-2 rounded-lg text-center transition ${on ? (b.dataset.mode === 'pro' ? 'bg-amber-400 text-slate-950' : 'bg-emerald-500 text-slate-950') : 'text-slate-400 hover:text-white'}`;
        b.setAttribute('aria-selected', on);
      });
      $$('[data-shop-tab]').forEach((b) => {
        const on = b.dataset.shopTab === shop.tab;
        b.className = `pb-2 -mb-px border-b-2 transition ${on ? 'text-white ' + (pro ? 'border-amber-400' : 'border-emerald-500') : 'text-slate-400 border-transparent hover:text-white'}`;
        b.setAttribute('aria-selected', on);
      });
      $('#coll-count').textContent = S().cards.length;
      $('#shop-packs').classList.toggle('hidden', shop.tab !== 'packs');
      $('#shop-coll').classList.toggle('hidden', shop.tab !== 'coll');
      $('#shop-legal').textContent = pro
        ? 'Argent réel • Paiement simulé dans cette maquette • 18+ • Limite de dépense quotidienne paramétrable'
        : 'Jetons virtuels sans valeur monétaire • Cartes non échangeables';

      if (shop.tab === 'packs') {
        if (pro) {
          const left = PRO_DAILY_LIMIT - state.pro.spentToday;
          $('#shop-banner').innerHTML = `<div class="p-3 rounded-2xl bg-amber-400/10 border border-amber-400/40 flex items-center justify-between gap-3">
            <div><p class="text-xs font-bold text-white">Ligue Pro • cartes échangeables</p><p class="text-[10px] text-amber-300">Limite du jour : ${euro(left)} restants</p></div>
            <button type="button" data-topup class="shrink-0 px-3 py-1.5 rounded-lg bg-slate-800 border border-amber-400/50 text-amber-300 text-[10px] font-extrabold hover:bg-slate-700 transition">+ 20 € (démo)</button>
          </div>`;
        } else {
          const claimed = state.free.dailyClaimed;
          $('#shop-banner').innerHTML = `<div class="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-between gap-3">
            <div><p class="text-xs font-bold text-white">Bonus quotidien</p><p class="text-[10px] text-emerald-300">${claimed ? 'Revenez demain pour 1 000 jetons' : '1 000 jetons offerts chaque jour'}</p></div>
            <button type="button" data-daily ${claimed ? 'disabled' : ''} class="shrink-0 px-3 py-1.5 rounded-lg ${claimed ? 'bg-slate-800 text-slate-500' : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'} text-[10px] font-extrabold transition">${claimed ? 'Récupéré ✓' : 'Récupérer'}</button>
          </div>`;
        }
        $('#pack-list').innerHTML = PACKS.map((pk) => {
          const cost = pro ? pk.price.pro : pk.price.free;
          const afford = cost <= S().wallet;
          const bar = RARITY_ORDER.filter((r) => pk.odds[r]).map((r) => `<span class="${RARITIES[r].bar} h-full" style="width:${pk.odds[r]}%"></span>`).join('');
          const legend = RARITY_ORDER.filter((r) => pk.odds[r]).map((r) => `<span class="${RARITIES[r].text}">${RARITIES[r].short} ${pk.odds[r]}%</span>`).join('<span class="text-slate-600"> • </span>');
          const btnCls = afford ? (pro ? 'bg-amber-400 text-slate-950 hover:bg-amber-300' : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400') : 'bg-slate-700 text-slate-400';
          return `<div class="p-3 rounded-2xl bg-slate-800/70 border border-slate-700/80 flex items-center gap-3 fade-in">
            <div class="w-14 h-20 rounded-lg border-2 ${packTone[pk.tone]} flex flex-col items-center justify-center shrink-0 shadow-lg shadow-slate-950/50">
              <span class="text-sm font-black">XV</span>
              <span class="text-[8px] font-bold mt-0.5 opacity-80">5 CARTES</span>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-xs font-extrabold text-white">${pk.name}</p>
              <p class="text-[10px] text-slate-400">${pk.desc}</p>
              <div class="mt-2 h-1.5 rounded-full overflow-hidden flex bg-slate-900" aria-hidden="true">${bar}</div>
              <p class="mt-1 text-[9px] font-semibold"><span class="sr-only">Probabilités : </span>${legend}</p>
            </div>
            <button type="button" data-buy-pack="${pk.id}" class="shrink-0 px-2.5 py-2 rounded-xl ${btnCls} text-[11px] font-extrabold tabular-nums transition" aria-label="Acheter ${pk.name} pour ${priceText(pk)}">${priceText(pk)}</button>
          </div>`;
        }).join('');
      } else {
        renderCollection();
      }
      $('#dash-wallet').textContent = pro ? euro(state.pro.wallet) : `${tokens(state.free.wallet)} ◆`;
      $('#dash-wallet').className = `text-xs font-bold ${pro ? 'text-amber-300' : 'text-emerald-300'}`;
      $('#dash-wallet-dot').className = `w-2.5 h-2.5 rounded-full ${pro ? 'bg-amber-400' : 'bg-emerald-400'}`;
    }

    function renderCollection() {
      const chips = [{ key: 'Tous', chip: 'Tous' }, ...slots];
      $('#c-filters').innerHTML = chips.map((c) => {
        const on = c.key === shop.filter;
        return `<button type="button" data-c-filter="${c.key}" aria-pressed="${on}" class="shrink-0 whitespace-nowrap px-3 py-1 rounded-full transition ${on ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'}">${c.chip}</button>`;
      }).join('');
      const list = S().cards
        .filter((c) => shop.filter === 'Tous' || byPid(c.pid).slot === shop.filter)
        .sort((a, b) => Number(b.isNew) - Number(a.isNew) || rank(b.rarity) - rank(a.rarity) || score(b) - score(a));
      const counts = RARITY_ORDER.map((r) => [r, S().cards.filter((c) => c.rarity === r).length]).filter(([, n]) => n);
      $('#c-meta').innerHTML = S().cards.length
        ? `${list.length} carte${list.length > 1 ? 's' : ''} • ` + counts.map(([r, n]) => `<span class="${RARITIES[r].text} font-semibold">${n} ${RARITIES[r].short}</span>`).join(' ') + ' • touchez une carte pour l’aligner'
        : '';
      if (!S().cards.length) {
        $('#c-grid').innerHTML = `<div class="col-span-3 py-10 flex flex-col items-center gap-3 text-center">
          <p class="text-xs text-slate-400 leading-relaxed">Votre collection ${mode === 'pro' ? 'Pro' : ''} est vide.<br />Ouvrez un pack pour obtenir vos 5 premières cartes.</p>
          <button type="button" data-shop-tab="packs" class="px-4 py-2 rounded-xl ${mode === 'pro' ? 'bg-amber-400' : 'bg-emerald-500'} text-slate-950 text-xs font-extrabold">Voir les packs</button>
        </div>`;
        return;
      }
      if (!list.length) { $('#c-grid').innerHTML = '<p class="col-span-3 py-8 text-center text-xs text-slate-400">Aucune carte à ce poste.</p>'; return; }
      $('#c-grid').innerHTML = list.map((c) => `<button type="button" data-coll="${c.uid}" class="text-left hover:-translate-y-0.5 transition" aria-label="${byPid(c.pid).name}, ${RARITIES[c.rarity].label}, score ${score(c)}${inXV(c) ? ', en jeu' : ', aligner dans mon XV'}">${miniCard(c)}</button>`).join('');
    }

    function squadChanged() {
      renderXV();
      renderShop();
      setValidated(false);
    }

    function setMode(m) {
      if (m === mode) return;
      mode = m;
      shop.filter = 'Tous';
      closeSheet();
      squadChanged();
      toast(phones.mercato, m === 'pro' ? 'Mode Pro : packs en argent réel, collection et ligue séparées' : 'Mode Gratuit : packs en jetons virtuels', m === 'pro' ? 'amber' : 'emerald');
    }

    /* Tirage : 5 cartes, raretés tirées selon les probabilités du pack, meilleure carte révélée en dernier */
    function rollRarity(odds) {
      let r = Math.random() * 100;
      for (const k of RARITY_ORDER) { r -= odds[k]; if (r < 0) return k; }
      return 'commune';
    }
    function drawPack(pack) {
      const rar = Array.from({ length: 5 }, () => rollRarity(pack.odds));
      if (pack.guarantee && !rar.some((r) => rank(r) >= rank(pack.guarantee))) rar[0] = pack.guarantee;
      rar.sort((a, b) => rank(a) - rank(b));
      return rar.map((r) => {
        const p = players[Math.floor(Math.random() * players.length)];
        const dup = S().cards.some((c) => c.pid === p.id && c.rarity === r);
        const c = makeCard(p.id, r, mode);
        c.dup = dup;
        return c;
      });
    }

    function buyPack(pack) {
      const st = S();
      const cost = mode === 'pro' ? pack.price.pro : pack.price.free;
      st.wallet = Math.round((st.wallet - cost) * 100) / 100;
      if (mode === 'pro') st.spentToday = Math.round((st.spentToday + cost) * 100) / 100;
      const cards = drawPack(pack);
      st.cards.push(...cards);
      renderShop();
      startOpening(pack, cards);
    }

    function startOpening(pack, cards) {
      shop.opening = { pack, cards };
      shop.revealed = 0;
      $('#opening-mode').textContent = mode === 'pro' ? 'Ligue Pro • cartes échangeables' : 'Ligue Gratuite';
      $('#opening-title').textContent = pack.name;
      $('#opening-hint').textContent = 'Touchez une carte pour la révéler';
      $('#opening-cards').innerHTML = cards.map((c, i) => `<button type="button" data-reveal="${i}" class="w-[30%] aspect-[3/4] rounded-xl border-2 border-slate-600 bg-slate-800 flex flex-col items-center justify-center gap-1 hover:border-slate-400 hover:-translate-y-1 transition" aria-label="Révéler la carte ${i + 1}">
          <span class="text-lg font-black text-slate-500">XV</span><span class="text-[9px] font-bold text-slate-500">${i + 1}/5</span>
        </button>`).join('');
      const ov = $('#opening');
      ov.classList.remove('hidden');
      ov.classList.add('flex', 'fade-in');
      $('#opening-reveal').classList.remove('hidden');
      $('#opening-done').textContent = 'Voir ma collection';
      $('#opening-reveal').focus();
    }
    function revealCard(i) {
      const slotEl = $(`[data-reveal="${i}"]`);
      if (!slotEl || !shop.opening) return;
      const c = shop.opening.cards[i];
      const wrap = document.createElement('div');
      wrap.className = `w-[30%] flip-in ${c.rarity === 'unique' ? 'glow-gold' : ''}`;
      wrap.innerHTML = miniCard(c, { badge: false }) + (c.dup ? '<p class="mt-1 text-center text-[8px] font-bold text-slate-400">DOUBLON</p>' : '<p class="mt-1 text-center text-[8px] font-bold text-emerald-400">NOUVELLE</p>');
      slotEl.replaceWith(wrap);
      shop.revealed += 1;
      if (rank(c.rarity) >= 2) toast(phones.mercato, `${RARITIES[c.rarity].label} ! ${byPid(c.pid).name}`, 'amber');
      if (shop.revealed === shop.opening.cards.length) {
        const best = shop.opening.cards.reduce((a, b) => (rank(b.rarity) > rank(a.rarity) || (rank(b.rarity) === rank(a.rarity) && score(b) > score(a)) ? b : a));
        $('#opening-hint').textContent = `Meilleure carte : ${byPid(best.pid).name} • ${RARITIES[best.rarity].label} • ${score(best)} pts`;
        $('#opening-reveal').classList.add('hidden');
      }
    }
    function closeOpening() {
      if (!shop.opening) return;
      const n = shop.opening.cards.length;
      shop.opening = null;
      const ov = $('#opening');
      ov.classList.add('hidden');
      ov.classList.remove('flex', 'fade-in');
      shop.tab = 'coll';
      shop.filter = 'Tous';
      renderShop();
      toast(phones.mercato, `${n} cartes ajoutées à votre collection`);
    }
    $('#opening-cards').addEventListener('click', (e) => {
      const b = e.target.closest('[data-reveal]');
      if (b) revealCard(Number(b.dataset.reveal));
    });
    $('#opening-reveal').addEventListener('click', () => {
      $$('[data-reveal]').forEach((b, k) => setTimeout(() => revealCard(Number(b.dataset.reveal)), k * 220));
    });
    $('#opening-done').addEventListener('click', () => {
      if (shop.opening && shop.revealed < shop.opening.cards.length) {
        $$('[data-reveal]').forEach((b) => revealCard(Number(b.dataset.reveal)));
        setTimeout(closeOpening, 500);
        return;
      }
      closeOpening();
    });

    function openConfirm(pack) {
      shop.pending = pack;
      updateConfirm();
      $('#shop-overlay').classList.remove('hidden');
      $('#confirm').classList.remove('hidden');
      $('#confirm').classList.add('slide-in');
      $('#confirm-cancel').focus();
    }
    function updateConfirm() {
      const pack = shop.pending;
      const st = state.pro;
      const cost = pack.price.pro;
      const enough = cost <= st.wallet;
      const underLimit = st.spentToday + cost <= PRO_DAILY_LIMIT;
      $('#confirm-pack').textContent = `${pack.name} • 5 cartes`;
      $('#confirm-price').textContent = euro(cost);
      $('#confirm-after').textContent = enough ? euro(st.wallet - cost) : `Solde insuffisant (${euro(st.wallet)})`;
      $('#confirm-after').className = `font-bold ${enough ? 'text-white' : 'text-rose-400'}`;
      $('#confirm-limit').textContent = `${euro(st.spentToday)} / ${euro(PRO_DAILY_LIMIT)}`;
      $('#confirm-limit').className = `font-bold ${underLimit ? 'text-white' : 'text-rose-400'}`;
      const pay = $('#confirm-pay');
      pay.dataset.action = !underLimit ? 'limit' : enough ? 'pay' : 'topup';
      pay.textContent = !underLimit ? 'Limite atteinte' : enough ? `Payer ${euro(cost)}` : 'Recharger 20 € (démo)';
      pay.disabled = !underLimit;
      pay.classList.toggle('opacity-40', !underLimit);
    }
    function closeConfirm() {
      shop.pending = null;
      $('#shop-overlay').classList.add('hidden');
      $('#confirm').classList.add('hidden');
      $('#confirm').classList.remove('slide-in');
    }
    function topUp() {
      state.pro.wallet = Math.round((state.pro.wallet + 20) * 100) / 100;
      renderShop();
      toast(phones.mercato, `Solde rechargé : ${euro(state.pro.wallet)} (paiement simulé)`, 'amber');
    }
    $('#shop-overlay').addEventListener('click', closeConfirm);
    $('#confirm-cancel').addEventListener('click', closeConfirm);
    $('#confirm-pay').addEventListener('click', () => {
      const action = $('#confirm-pay').dataset.action;
      if (action === 'topup') { topUp(); updateConfirm(); return; }
      const pack = shop.pending;
      if (action !== 'pay' || !pack) return;
      closeConfirm();
      buyPack(pack);
    });

    phones.mercato.addEventListener('click', (e) => {
      const modeBtn = e.target.closest('[data-mode]');
      if (modeBtn) { setMode(modeBtn.dataset.mode); return; }
      const tab = e.target.closest('[data-shop-tab]');
      if (tab) { shop.tab = tab.dataset.shopTab; renderShop(); return; }
      const filt = e.target.closest('[data-c-filter]');
      if (filt) { shop.filter = filt.dataset.cFilter; renderCollection(); return; }
      if (e.target.closest('[data-daily]')) {
        if (state.free.dailyClaimed) return;
        state.free.dailyClaimed = true;
        state.free.wallet += 1000;
        renderShop();
        $('#shop-wallet').classList.add('pop');
        setTimeout(() => $('#shop-wallet').classList.remove('pop'), 450);
        toast(phones.mercato, '+1 000 jetons ajoutés');
        return;
      }
      if (e.target.closest('[data-topup]')) { topUp(); return; }
      const buy = e.target.closest('[data-buy-pack]');
      if (buy) {
        const pack = packById(buy.dataset.buyPack);
        if (mode === 'pro') { openConfirm(pack); return; }
        const missing = pack.price.free - state.free.wallet;
        if (missing > 0) {
          toast(phones.mercato, `Il vous manque ${tokens(missing)} jetons${state.free.dailyClaimed ? '' : ' • récupérez le bonus quotidien'}`, 'rose');
          return;
        }
        buyPack(pack);
        return;
      }
      const coll = e.target.closest('[data-coll]');
      if (coll) {
        const c = cardByUid(coll.dataset.coll);
        const p = byPid(c.pid);
        if (inXV(c)) { c.isNew = false; renderCollection(); toast(phones.mercato, `${p.name} est déjà dans votre XV`); return; }
        const prev = assignCard(c);
        toast(phones.mercato, prev ? `${surname(p.name)} (${RARITIES[c.rarity].label}, ${score(c)}) remplace ${surname(byPid(prev.pid).name)} dans votre XV` : `${p.name} aligné au poste ${slotOf(p.slot).label}`);
      }
    });

    renderXV(); renderShop();

    /* ---------- LIVE MATCH ---------- */
    const statLabels = {
      essai: ['essai', 'essais'], passe: ['passe décisive', 'passes décisives'], franch: ['franchissement', 'franchissements'],
      plaq: ['plaquage', 'plaquages'], gratt: ['grattage', 'grattages'],
    };
    const statPts = { essai: 10, passe: 4, franch: 3, plaq: 1, gratt: 3 };
    const live = {
      total: 214, minute: 68, rank: 245, gain: 3, running: true, last: 0,
      players: [
        { ini: 'AD', name: 'Antoine Dupont', club: 'ST', c: ['bg-red-950', 'border-red-500', 'text-red-300'], pts: 34, cap: true, stats: { essai: 1, passe: 2 }, events: ['essai', 'passe', 'franch', 'plaq'] },
        { ini: 'DP', name: 'Damian Penaud', club: 'UBB', c: ['bg-rose-950', 'border-rose-500', 'text-rose-300'], pts: 22, stats: { essai: 1, franch: 3 }, events: ['essai', 'franch', 'franch', 'plaq'] },
        { ini: 'GA', name: 'Grégory Alldritt', club: 'SR', c: ['bg-sky-950', 'border-sky-500', 'text-sky-300'], pts: 18, stats: { plaq: 12, gratt: 2 }, events: ['plaq', 'plaq', 'gratt', 'franch'] },
      ],
    };
    const statsText = (s) => Object.entries(s).map(([k, v]) => `${v} ${statLabels[k][v > 1 ? 1 : 0]}`).join(', ');

    function renderLive() {
      $('#live-total').textContent = live.total;
      $('#live-minute').textContent = `• ${live.minute}'`;
      $('#live-rank').textContent = live.rank;
      $('#live-gain').textContent = `+${live.gain} places`;
      const p = live.players[live.last];
      $('#live-alert').innerHTML = `
        <div class="w-9 h-9 rounded-full ${p.c[0].replace('950', '900')} border ${p.c[1].replace('500', '400')} flex items-center justify-center text-xs font-bold text-white">${p.ini}</div>
        <div>
          <p class="text-xs font-bold text-white">${p.name} (${p.club}) : <span class="text-emerald-400">+${p.pts} pts</span></p>
          <p class="text-[10px] text-slate-300">🏉 ${statsText(p.stats)}${p.cap ? ' (Cap. x2)' : ''}</p>
        </div>`;
      $('#live-list').innerHTML = live.players.map((pl, i) => `
        <div class="p-3 rounded-2xl bg-slate-800/70 border ${i === live.last && live.running ? 'border-emerald-500/50' : 'border-slate-700/80'} flex items-center justify-between transition">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full ${pl.c[0]} border ${pl.c[1]} flex items-center justify-center text-xs font-bold ${pl.c[2]}">${pl.ini}</div>
            <div>
              <p class="text-xs font-bold text-white">${pl.name}</p>
              <p class="text-[10px] text-slate-400">${pl.cap ? `${pl.club} • ${live.minute}' jouées` : `Live • ${statsText(pl.stats)}`}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-xs font-extrabold text-emerald-400">${pl.pts} pts</p>
            <p class="text-[10px] font-semibold ${live.minute >= 80 ? 'text-slate-400' : 'text-rose-400'}">${live.minute >= 80 ? 'Final' : 'Live'}</p>
          </div>
        </div>`).join('');
    }
    function setStatus() {
      const s = $('#live-status');
      if (live.minute >= 80) { s.textContent = '■ TERMINÉ • REJOUER'; s.className = 'text-[10px] font-bold text-slate-400 tracking-wider hover:text-white transition'; }
      else if (live.running) { s.textContent = '● EN DIRECT'; s.className = 'text-[10px] font-bold text-rose-500 tracking-wider blink'; }
      else { s.textContent = '❚❚ EN PAUSE'; s.className = 'text-[10px] font-bold text-amber-400 tracking-wider'; }
    }
    function liveTick() {
      if (!live.running || live.minute >= 80) return;
      live.minute += 1;
      if (Math.random() < 0.85) {
        live.last = Math.floor(Math.random() * live.players.length);
        const p = live.players[live.last];
        const ev = p.events[Math.floor(Math.random() * p.events.length)];
        const gain = statPts[ev] * (p.cap ? 2 : 1);
        p.stats[ev] = (p.stats[ev] || 0) + 1;
        p.pts += gain;
        live.total += gain;
        $('#dash-points').textContent = 142 + (live.total - 214);
        if (gain >= 6) {
          live.gain += 1;
          live.rank = Math.max(1, live.rank - Math.ceil(Math.random() * 6));
          notifs += 1;
          $('#notif-btn').textContent = notifs;
        }
        $('#live-total').classList.remove('pop'); void $('#live-total').offsetWidth;
        renderLive();
        $('#live-total').classList.add('pop');
      } else {
        renderLive();
      }
      if (live.minute >= 80) setStatus();
    }
    $('#live-status').addEventListener('click', () => {
      if (live.minute >= 80) {
        live.minute = 68; live.total = 214; live.rank = 245; live.gain = 3; live.last = 0; live.running = true;
        live.players[0].pts = 34; live.players[0].stats = { essai: 1, passe: 2 };
        live.players[1].pts = 22; live.players[1].stats = { essai: 1, franch: 3 };
        live.players[2].pts = 18; live.players[2].stats = { plaq: 12, gratt: 2 };
        $('#dash-points').textContent = 142;
        renderLive();
      } else {
        live.running = !live.running;
      }
      setStatus();
    });
    renderLive(); setStatus();
    setInterval(liveTick, 3500);
  </script>
</body>
</html>
  );
}
