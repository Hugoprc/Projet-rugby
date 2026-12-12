"use client";

import React, { useState, useEffect, useMemo } from "react";

// ============================================================================
// TYPES & DONNÉES
// ============================================================================

type ScreenKey = "dash" | "xv" | "mercato" | "live";
type GameMode = "free" | "pro";
type RarityKey = "commune" | "rare" | "super" | "unique";
type BaseSlotKey = "pil" | "tal" | "l2" | "l3" | "char" | "cen" | "aa";
type SlotKey = BaseSlotKey | "extra";

interface Player {
  id: string;
  ab: string;
  name: string;
  club: string;
  pos: string;
  slot: BaseSlotKey;
  form: number;
  avg: number;
}

interface CardItem {
  uid: string;
  pid: string;
  rarity: RarityKey;
  mode: GameMode;
  serial: string;
  isNew: boolean;
  dup?: boolean;
}

interface PackDef {
  id: string;
  name: string;
  desc: string;
  guarantee?: RarityKey;
  odds: Record<RarityKey, number>;
  price: { free: number; pro: number };
  tone: "slate" | "sky" | "rose" | "amber";
}

interface LivePlayer {
  ini: string;
  name: string;
  club: string;
  colors: [string, string, string];
  pts: number;
  cap?: boolean;
  stats: Record<string, number>;
  events: string[];
}

const SLOTS: { key: SlotKey; label: string; short?: string; chip: string }[] = [
  { key: "pil", label: "Pilier", chip: "Piliers" },
  { key: "tal", label: "Talonneur", chip: "Talonneurs" },
  { key: "l2", label: "2e ligne", chip: "2e ligne" },
  { key: "l3", label: "3e ligne", chip: "3e ligne" },
  { key: "char", label: "Charnière (9/10)", short: "Charnière", chip: "Charnière" },
  { key: "cen", label: "Centre", chip: "Centres" },
  { key: "aa", label: "Ailier / Arrière", short: "Ail. / Arr.", chip: "Ailiers / Arr." },
  { key: "extra", label: "Extra (Tous postes)", short: "Extra ★", chip: "Extra" },
];

const PITCH_ROWS: SlotKey[][] = [
  ["pil", "tal"],
  ["l2", "l3"],
  ["char", "cen"],
  ["aa", "extra"],
];

const PLAYERS: Player[] = [
  { id: "CB", ab: "BAI", name: "Cyril Baille", club: "ST", pos: "Pilier gauche", slot: "pil", form: 7.6, avg: 14 },
  { id: "UA", ab: "ATO", name: "Uini Atonio", club: "SR", pos: "Pilier droit", slot: "pil", form: 7.1, avg: 12 },
  { id: "JG", ab: "GRO", name: "Jean-Baptiste Gros", club: "RCT", pos: "Pilier gauche", slot: "pil", form: 7.3, avg: 13 },
  { id: "PM", ab: "MAU", name: "Peato Mauvaka", club: "ST", pos: "Talonneur", slot: "tal", form: 7.8, avg: 15 },
  { id: "JM", ab: "MAR", name: "Julien Marchand", club: "ST", pos: "Talonneur", slot: "tal", form: 7.2, avg: 11 },
  { id: "TF", ab: "FLA", name: "Thibaud Flament", club: "ST", pos: "Deuxième ligne", slot: "l2", form: 8.0, avg: 17 },
  { id: "CW", ab: "WOK", name: "Cameron Woki", club: "R92", pos: "Deuxième ligne", slot: "l2", form: 7.5, avg: 15 },
  { id: "TM", ab: "MEA", name: "Thomas Meafou", club: "ST", pos: "Deuxième ligne", slot: "l2", form: 7.5, avg: 12 },
  { id: "GA", ab: "ALD", name: "Grégory Alldritt", club: "SR", pos: "Troisième ligne centre", slot: "l3", form: 8.4, avg: 19 },
  { id: "CO", ab: "OLL", name: "Charles Ollivon", club: "RCT", pos: "Troisième ligne aile", slot: "l3", form: 7.7, avg: 16 },
  { id: "FC", ab: "CRO", name: "François Cros", club: "ST", pos: "Troisième ligne aile", slot: "l3", form: 7.4, avg: 14 },
  { id: "AD", ab: "DUP", name: "Antoine Dupont", club: "ST", pos: "Demi de mêlée (9)", slot: "char", form: 8.8, avg: 24 },
  { id: "NL", ab: "LEG", name: "Nolann Le Garrec", club: "R92", pos: "Demi de mêlée (9)", slot: "char", form: 7.7, avg: 13 },
  { id: "MJ", ab: "JAL", name: "Matthieu Jalibert", club: "UBB", pos: "Ouvreur (10)", slot: "char", form: 8.1, avg: 20 },
  { id: "RN", ab: "NTA", name: "Romain Ntamack", club: "ST", pos: "Ouvreur (10)", slot: "char", form: 7.9, avg: 18 },
  { id: "JD", ab: "DAN", name: "Jonathan Danty", club: "SR", pos: "Centre", slot: "cen", form: 7.3, avg: 14 },
  { id: "GF", ab: "FIC", name: "Gaël Fickou", club: "R92", pos: "Centre", slot: "cen", form: 7.8, avg: 15 },
  { id: "YM", ab: "MOE", name: "Yoram Moefana", club: "UBB", pos: "Centre", slot: "cen", form: 6.9, avg: 10 },
  { id: "DP", ab: "PEN", name: "Damian Penaud", club: "UBB", pos: "Ailier", slot: "aa", form: 8.6, avg: 20 },
  { id: "LB", ab: "LBB", name: "Louis Bielle-Biarrey", club: "UBB", pos: "Ailier", slot: "aa", form: 8.3, avg: 18 },
  { id: "TR", ab: "RAM", name: "Thomas Ramos", club: "ST", pos: "Arrière", slot: "aa", form: 8.5, avg: 21 },
];

const RARITY_ORDER: RarityKey[] = ["commune", "rare", "super", "unique"];
const RARITIES: Record<
  RarityKey,
  { label: string; short: string; bonus: number; supply: number; card: string; text: string; bar: string; ring: string }
> = {
  commune: { label: "Commune", short: "C", bonus: 0, supply: 0, card: "bg-slate-800 border-slate-500", text: "text-slate-300", bar: "bg-slate-400", ring: "border-slate-400" },
  rare: { label: "Rare", short: "R", bonus: 8, supply: 100, card: "bg-sky-950 border-sky-400", text: "text-sky-300", bar: "bg-sky-400", ring: "border-sky-400" },
  super: { label: "Super rare", short: "SR", bonus: 15, supply: 10, card: "bg-rose-950 border-rose-400", text: "text-rose-300", bar: "bg-rose-400", ring: "border-rose-400" },
  unique: { label: "Unique", short: "U", bonus: 25, supply: 1, card: "bg-amber-950 border-amber-400 shadow-lg shadow-amber-500/30", text: "text-amber-300", bar: "bg-amber-400", ring: "border-amber-400" },
};

const PACKS: PackDef[] = [
  { id: "decouverte", name: "Pack Découverte", desc: "Idéal pour compléter son équipe", odds: { commune: 80, rare: 18, super: 2, unique: 0 }, price: { free: 500, pro: 2.99 }, tone: "slate" },
  { id: "club", name: "Pack Club", desc: "1 Rare minimum garantie", guarantee: "rare", odds: { commune: 55, rare: 35, super: 9, unique: 1 }, price: { free: 1500, pro: 7.99 }, tone: "sky" },
  { id: "elite", name: "Pack Élite", desc: "1 Super rare minimum garantie", guarantee: "super", odds: { commune: 20, rare: 50, super: 25, unique: 5 }, price: { free: 4000, pro: 19.99 }, tone: "rose" },
  { id: "legende", name: "Pack Légende", desc: "Aucune commune • 15 % d'Unique", guarantee: "super", odds: { commune: 0, rare: 40, super: 45, unique: 15 }, price: { free: 10000, pro: 49.99 }, tone: "amber" },
];

const PACK_TONE: Record<PackDef["tone"], string> = {
  slate: "bg-slate-700 border-slate-400 text-slate-100",
  sky: "bg-sky-900 border-sky-400 text-sky-200",
  rose: "bg-rose-900 border-rose-400 text-rose-200",
  amber: "bg-amber-900 border-amber-400 text-amber-200",
};

const STAT_LABELS: Record<string, [string, string]> = {
  essai: ["essai", "essais"],
  passe: ["passe décisive", "passes décisives"],
  franch: ["franchissement", "franchissements"],
  plaq: ["plaquage", "plaquages"],
  gratt: ["grattage", "grattages"],
};
const STAT_PTS: Record<string, number> = { essai: 10, passe: 4, franch: 3, plaq: 1, gratt: 3 };
const PRO_DAILY_LIMIT = 100;

// Helpers
const byPid = (id: string) => PLAYERS.find((p) => p.id === id)!;
const slotOf = (k: SlotKey) => SLOTS.find((s) => s.key === k)!;
const surname = (name: string) => name.slice(name.indexOf(" ") + 1);
const rank = (r: RarityKey) => RARITY_ORDER.indexOf(r);
const cardScore = (c: CardItem) => Math.min(100, Math.round(byPid(c.pid).form * 8.5) + RARITIES[c.rarity].bonus);
const euro = (n: number) => n.toFixed(2).replace(".", ",") + " €";
const tokens = (n: number) => n.toLocaleString("fr-FR");

let globalSeq = 1;
function createCard(pid: string, rarity: RarityKey, m: GameMode, isNew = true): CardItem {
  const sup = RARITIES[rarity].supply;
  return {
    uid: `c${globalSeq++}`,
    pid,
    rarity,
    mode: m,
    serial: sup ? `${1 + Math.floor(Math.random() * sup)}/${sup}` : "",
    isNew,
  };
}

function buildInitialFreeState() {
  const starter: Record<SlotKey, string> = {
    pil: "JG",
    tal: "JM",
    l2: "TM",
    l3: "FC",
    char: "NL",
    cen: "YM",
    aa: "LB",
    extra: "RN", // Romain Ntamack en Extra dès le départ (remplaçable par n'importe quel poste)
  };
  const cards: CardItem[] = [];
  const squad: Partial<Record<SlotKey, string>> = {};
  (Object.entries(starter) as [SlotKey, string][]).forEach(([slot, pid]) => {
    const c = createCard(pid, "commune", "free", false);
    cards.push(c);
    squad[slot] = c.uid;
  });
  // Carte supplémentaire en réserve pour tester le changement
  cards.push(createCard("CO", "commune", "free", false));

  return {
    wallet: 2500,
    cards,
    squad,
    captain: squad.char || null,
    dailyClaimed: false,
  };
}

// ============================================================================
// COMPOSANT PRINCIPAL
// ============================================================================

export default function XVFantasyApp() {
  const [screen, setScreen] = useState<ScreenKey>("dash");
  const [mode, setMode] = useState<GameMode>("free");
  const [toastData, setToastData] = useState<{ msg: string; tone: "emerald" | "rose" | "amber" } | null>(null);

  const [clock, setClock] = useState("9:41");
  const [remaining, setRemaining] = useState((1 * 24 + 4) * 3600 + 22 * 60);
  const [notifs, setNotifs] = useState(0);
  const [matchReminders, setMatchReminders] = useState<Record<string, boolean>>({});

  const [freeState, setFreeState] = useState(buildInitialFreeState);
  const [proState, setProState] = useState<{
    wallet: number;
    cards: CardItem[];
    squad: Partial<Record<SlotKey, string>>;
    captain: string | null;
    spentToday: number;
  }>({ wallet: 20, cards: [], squad: {}, captain: null, spentToday: 0 });

  const [xvValidated, setXvValidated] = useState(false);
  const [selectedCardState, setSelectedCardState] = useState<{ uid: string; slot: SlotKey } | null>(null);
  const [pickerSlot, setPickerSlot] = useState<SlotKey | null>(null);

  const [shopTab, setShopTab] = useState<"packs" | "coll">("packs");
  const [collFilter, setCollFilter] = useState<"Tous" | BaseSlotKey>("Tous");
  const [confirmPack, setConfirmPack] = useState<PackDef | null>(null);
  const [openingPack, setOpeningPack] = useState<{ pack: PackDef; cards: CardItem[] } | null>(null);
  const [revealedIndices, setRevealedIndices] = useState<number[]>([]);

  const [liveState, setLiveState] = useState<{
    total: number;
    minute: number;
    rank: number;
    gain: number;
    running: boolean;
    last: number;
    players: LivePlayer[];
  }>({
    total: 214,
    minute: 68,
    rank: 245,
    gain: 3,
    running: true,
    last: 0,
    players: [
      { ini: "AD", name: "Antoine Dupont", club: "ST", colors: ["bg-red-950", "border-red-500", "text-red-300"], pts: 34, cap: true, stats: { essai: 1, passe: 2 }, events: ["essai", "passe", "franch", "plaq"] },
      { ini: "DP", name: "Damian Penaud", club: "UBB", colors: ["bg-rose-950", "border-rose-500", "text-rose-300"], pts: 22, stats: { essai: 1, franch: 3 }, events: ["essai", "franch", "franch", "plaq"] },
      { ini: "GA", name: "Grégory Alldritt", club: "SR", colors: ["bg-sky-950", "border-sky-500", "text-sky-300"], pts: 18, stats: { plaq: 12, gratt: 2 }, events: ["plaq", "plaq", "gratt", "franch"] },
    ],
  });

  const currentUniverse = mode === "free" ? freeState : proState;

  const showToast = (msg: string, tone: "emerald" | "rose" | "amber" = "emerald") => {
    setToastData({ msg, tone });
  };

  useEffect(() => {
    if (!toastData) return;
    const t = setTimeout(() => setToastData(null), 2700);
    return () => clearTimeout(t);
  }, [toastData]);
// Enregistrement du Service Worker pour la PWA / PWABuilder
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch((err) => {
        console.error("Erreur Service Worker:", err);
      });
    }
  }, []);
  useEffect(() => {
    const updateClock = () => {
      const d = new Date();
      setClock(`${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`);
    };
    updateClock();
    const timer = setInterval(() => {
      updateClock();
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveState((prev) => {
        if (!prev.running || prev.minute >= 80) return prev;
        const nextMin = prev.minute + 1;
        if (Math.random() < 0.85) {
          const idx = Math.floor(Math.random() * prev.players.length);
          const target = prev.players[idx];
          const ev = target.events[Math.floor(Math.random() * target.events.length)];
          const gain = STAT_PTS[ev] * (target.cap ? 2 : 1);
          const updatedPlayers = prev.players.map((pl, i) =>
            i === idx
              ? {
                  ...pl,
                  pts: pl.pts + gain,
                  stats: { ...pl.stats, [ev]: (pl.stats[ev] || 0) + 1 },
                }
              : pl
          );
          if (gain >= 6) {
            setNotifs((n) => n + 1);
          }
          return {
            ...prev,
            minute: nextMin,
            last: idx,
            total: prev.total + gain,
            gain: gain >= 6 ? prev.gain + 1 : prev.gain,
            rank: gain >= 6 ? Math.max(1, prev.rank - Math.ceil(Math.random() * 6)) : prev.rank,
            players: updatedPlayers,
          };
        }
        return { ...prev, minute: nextMin };
      });
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const countdownText = useMemo(() => {
    const d = Math.floor(remaining / 86400);
    const h = Math.floor((remaining % 86400) / 3600);
    const m = Math.floor((remaining % 3600) / 60);
    const s = remaining % 60;
    return `${d}j ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
  }, [remaining]);

  const cardByUid = (uid: string | null | undefined) =>
    uid ? currentUniverse.cards.find((c) => c.uid === uid) || null : null;
  const holder = (slot: SlotKey) => cardByUid(currentUniverse.squad[slot]);

  // Vérifie sur quel poste une carte est actuellement alignée (poste naturel OU Extra)
  const assignedSlotOf = (c: CardItem): SlotKey | null => {
    const entry = (Object.entries(currentUniverse.squad) as [SlotKey, string | undefined][]).find(
      ([, uid]) => uid === c.uid
    );
    return entry ? entry[0] : null;
  };
  const isInTeam = (c: CardItem) => assignedSlotOf(c) !== null;

  const teamScore = SLOTS.reduce((acc, s) => acc + (holder(s.key) ? cardScore(holder(s.key)!) : 0), 0);
  const filledSlotsCount = SLOTS.filter((s) => holder(s.key)).length;

  const navigate = (target: ScreenKey) => {
    setScreen(target);
  };

  // Assigner une carte soit à un poste cible précis (ex: "extra"), soit automatiquement
  const assignCard = (c: CardItem, targetSlot?: SlotKey) => {
    const naturalSlot = byPid(c.pid).slot;
    const currentSlot = assignedSlotOf(c);
    // Si aucun poste cible n'est précisé (clic depuis la collection), on place au poste naturel s'il est libre, sinon en Extra
    const slot: SlotKey =
      targetSlot || (currentUniverse.squad[naturalSlot] ? "extra" : naturalSlot);

    const prev = holder(slot);

    const updater = <T extends typeof freeState | typeof proState>(st: T): T => {
      const nextSquad = { ...st.squad };
      // Si la carte était déjà sur un autre poste (ex: passée de poste naturel vers Extra), on libère l'ancien poste
      if (currentSlot && currentSlot !== slot) {
        delete nextSquad[currentSlot];
      }
      nextSquad[slot] = c.uid;
      return {
        ...st,
        cards: st.cards.map((item) => (item.uid === c.uid ? { ...item, isNew: false } : item)),
        squad: nextSquad,
        captain: prev && st.captain === prev.uid ? c.uid : st.captain,
      };
    };

    if (mode === "free") setFreeState(updater);
    else setProState(updater);
    setXvValidated(false);
    return { prev, assignedSlot: slot };
  };

  const buyPack = (pack: PackDef) => {
    const cost = mode === "pro" ? pack.price.pro : pack.price.free;
    const rarities: RarityKey[] = Array.from({ length: 5 }, () => {
      let r = Math.random() * 100;
      for (const k of RARITY_ORDER) {
        r -= pack.odds[k];
        if (r < 0) return k;
      }
      return "commune";
    });
    if (pack.guarantee && !rarities.some((r) => rank(r) >= rank(pack.guarantee!))) {
      rarities[0] = pack.guarantee;
    }
    rarities.sort((a, b) => rank(a) - rank(b));

    const drawn = rarities.map((r) => {
      const p = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
      const dup = currentUniverse.cards.some((c) => c.pid === p.id && c.rarity === r);
      const card = createCard(p.id, r, mode, true);
      card.dup = dup;
      return card;
    });

    if (mode === "free") {
      setFreeState((st) => ({
        ...st,
        wallet: Math.round((st.wallet - cost) * 100) / 100,
        cards: [...st.cards, ...drawn],
      }));
    } else {
      setProState((st) => ({
        ...st,
        wallet: Math.round((st.wallet - cost) * 100) / 100,
        spentToday: Math.round((st.spentToday + cost) * 100) / 100,
        cards: [...st.cards, ...drawn],
      }));
    }

    setOpeningPack({ pack, cards: drawn });
    setRevealedIndices([]);
  };

  const revealCard = (index: number) => {
    if (!openingPack || revealedIndices.includes(index)) return;
    setRevealedIndices((prev) => [...prev, index]);
    const c = openingPack.cards[index];
    if (rank(c.rarity) >= 2) {
      showToast(`${RARITIES[c.rarity].label} ! ${byPid(c.pid).name}`, "amber");
    }
  };

  const revealAllCards = () => {
    if (!openingPack) return;
    openingPack.cards.forEach((_, idx) => {
      setTimeout(() => {
        setRevealedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      }, idx * 180);
    });
  };

  const closeOpening = () => {
    if (!openingPack) return;
    const count = openingPack.cards.length;
    setOpeningPack(null);
    setRevealedIndices([]);
    setShopTab("coll");
    setCollFilter("Tous");
    showToast(`${count} cartes ajoutées à votre collection`);
  };

  const selectedCard = selectedCardState ? cardByUid(selectedCardState.uid) : null;
  const statsText = (s: Record<string, number>) =>
    Object.entries(s)
      .map(([k, v]) => `${v} ${STAT_LABELS[k][v > 1 ? 1 : 0]}`)
      .join(", ");

  return (
    <div className="min-h-[100dvh] bg-[#080E1A] text-[#F8FAFC] flex flex-col items-center justify-between font-sans selection:bg-emerald-500 selection:text-slate-950">
      <style>{`
        .rugby-pitch {
          background: repeating-linear-gradient(to bottom, #155734 0px, #155734 38px, #19663D 38px, #19663D 76px);
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { scrollbar-width: none; }
        @keyframes flipIn { from { transform: perspective(600px) rotateY(90deg); opacity: .2; } to { transform: perspective(600px) rotateY(0); opacity: 1; } }
        .flip-in { animation: flipIn .4s ease forwards; }
      `}</style>

      <div className="w-full max-w-md min-h-[100dvh] bg-[#0F172A] flex flex-col justify-between relative shadow-2xl overflow-hidden">
        {toastData && (
          <div
            role="status"
            className={`fixed top-12 left-1/2 -translate-x-1/2 z-[70] w-[90%] max-w-sm px-4 py-2.5 rounded-xl bg-slate-950/95 border ${
              toastData.tone === "rose"
                ? "border-rose-500/60"
                : toastData.tone === "amber"
                ? "border-amber-500/60"
                : "border-emerald-500/60"
            } text-[11px] font-semibold text-white text-center shadow-2xl`}
          >
            {toastData.msg}
          </div>
        )}

        {/* Status Bar Mobile */}
        <div className="px-6 pt-3 pb-1.5 flex justify-between items-center text-[11px] font-semibold text-white shrink-0">
          <span>{clock}</span>
          <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">XV FANTASY</span>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-2 bg-white rounded-xs inline-block" />
            <span className="w-3.5 h-2 bg-white rounded-xs inline-block" />
          </div>
        </div>

        {/* =================================================================
            ÉCRAN 1 : ACCUEIL / DASHBOARD
        ================================================================== */}
        {screen === "dash" && (
          <div className="px-5 flex-1 flex flex-col gap-4 overflow-y-auto pb-24 pt-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-300 flex items-center justify-center font-bold text-slate-950 text-sm">
                  AR
                </div>
                <span className="font-bold text-sm text-white">Arnaud</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate("mercato")}
                  className="px-3 py-1.5 rounded-full bg-slate-800/90 border border-amber-500/30 flex items-center gap-1.5 hover:border-amber-400/70 transition"
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${mode === "pro" ? "bg-amber-400" : "bg-emerald-400"}`} />
                  <span className={`text-xs font-bold ${mode === "pro" ? "text-amber-300" : "text-emerald-300"}`}>
                    {mode === "pro" ? euro(proState.wallet) : `${tokens(freeState.wallet)} ◆`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    showToast(notifs ? `${notifs} nouvelle(s) action(s) en direct` : "Aucune notification");
                    setNotifs(0);
                  }}
                  className="px-2.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-bold text-slate-300"
                >
                  {notifs}
                </button>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-slate-800 to-slate-800 border border-amber-500/40 text-center">
              <p className="text-xs font-extrabold tracking-wider text-white uppercase">JOURNÉE 14 — TOP 14</p>
              <p className="text-xs font-medium text-amber-400 mt-1">
                Fin des compositions dans <span className="font-bold tabular-nums">{countdownText}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => showToast("Ligue des Copains : 4e sur 24 — 38 pts du leader")}
              className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex items-center justify-between text-left hover:bg-slate-800 transition"
            >
              <div>
                <p className="text-[11px] font-medium text-slate-400">Classement en direct</p>
                <p className="text-base font-bold text-white mt-0.5">
                  4e / 24 • <span className="text-slate-300 font-semibold">Ligue des Copains</span>
                </p>
              </div>
              <span className="text-slate-400 text-lg font-bold">›</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("live")}
              className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex items-center justify-between text-left hover:bg-slate-800 transition"
            >
              <div>
                <p className="text-[11px] font-medium text-slate-400">Points Journée 14</p>
                <p className="text-xl font-extrabold text-emerald-400 mt-0.5">
                  {142 + (liveState.total - 214)} pts
                </p>
              </div>
              <span className="text-slate-400 text-lg font-bold">›</span>
            </button>

            <div>
              <p className="text-xs font-bold text-slate-300 mb-2.5">Matchs de la journée</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: "ST vs UBB", t1: "ST", c1: "bg-red-950 border-red-500 text-red-400", t2: "UBB", c2: "bg-rose-950 border-rose-400 text-rose-300", time: "Sam. 15:00", activeTime: true },
                  { id: "ASM vs RCT", t1: "ASM", c1: "bg-amber-950 border-amber-400 text-amber-300", t2: "RCT", c2: "bg-red-950 border-red-600 text-red-400", time: "Sam. 17:00", activeTime: false },
                ].map((m) => {
                  const active = !!matchReminders[m.id];
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setMatchReminders((prev) => ({ ...prev, [m.id]: !active }));
                        showToast(!active ? `Rappel activé : ${m.id}` : `Rappel retiré : ${m.id}`);
                      }}
                      className={`p-3.5 rounded-2xl bg-slate-800/70 border ${
                        active ? "border-emerald-500/70" : "border-slate-700/70"
                      } flex flex-col items-center transition`}
                    >
                      <div className="flex items-center gap-2.5 my-1">
                        <span className={`w-8 h-8 rounded-full border text-[10px] font-extrabold flex items-center justify-center ${m.c1}`}>
                          {m.t1}
                        </span>
                        <span className="text-[10px] font-bold text-slate-500">VS</span>
                        <span className={`w-8 h-8 rounded-full border text-[10px] font-extrabold flex items-center justify-center ${m.c2}`}>
                          {m.t2}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-white mt-1.5">{m.id}</p>
                      <p className={`text-[10px] font-medium mt-0.5 ${m.activeTime ? "text-emerald-400" : "text-slate-400"}`}>
                        {m.time}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-300 mb-2.5">Actions rapides</p>
              <div className="grid grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => navigate("xv")}
                  className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5"
                >
                  <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs">EQ</div>
                  <span className="text-[10px] font-medium text-slate-300">Mon équipe</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate("mercato")}
                  className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">▣</div>
                  <span className="text-[10px] font-medium text-slate-300">Packs</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate("live")}
                  className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5"
                >
                  <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs">●</div>
                  <span className="text-[10px] font-medium text-slate-300">Live</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast("Les ligues arrivent bientôt", "amber")}
                  className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5"
                >
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">★</div>
                  <span className="text-[10px] font-medium text-slate-300">Ligues</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            ÉCRAN 2 : MON ÉQUIPE (COMPOSITION TERRAIN — 8 JOUEURS DONT EXTRA)
        ================================================================== */}
        {screen === "xv" && (
          <div className="flex-1 flex flex-col justify-between pb-20 overflow-hidden">
            <div className="px-5 flex items-center justify-between pt-1">
              <button type="button" onClick={() => navigate("dash")} className="text-slate-400 text-lg font-bold">
                ‹
              </button>
              <div className="text-center">
                <h2 className="text-sm font-extrabold text-white">MON ÉQUIPE • J14</h2>
                <p className={`text-[11px] font-medium ${mode === "free" ? "text-emerald-400" : "text-amber-400"}`}>
                  {mode === "free" ? "Ligue Gratuite" : "Ligue Pro"} • Score équipe {teamScore}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast("7 postes fixes + 1 Extra libre (n'importe quel poste de votre collection). Capitaine x2.")
                }
                className="w-6 h-6 rounded-full border border-slate-600 text-slate-400 text-xs flex items-center justify-center"
              >
                ?
              </button>
            </div>

            <div className="mx-5 mt-2.5 flex items-center gap-3">
              <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    filledSlotsCount < SLOTS.length ? "bg-amber-400" : "bg-emerald-500"
                  }`}
                  style={{ width: `${(filledSlotsCount / SLOTS.length) * 100}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-300 tabular-nums">
                {filledSlotsCount}/{SLOTS.length} postes
              </span>
            </div>

            {/* Terrain de Rugby (8 postes : 2-2-2-2) */}
            <div className="mx-4 my-2.5 flex-1 rounded-2xl rugby-pitch border-2 border-white/25 relative flex flex-col justify-between py-3 px-2 overflow-hidden">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/40" />
              <div className="absolute inset-x-0 top-1/4 border-t border-white/20" />
              <div className="absolute inset-x-0 bottom-1/4 border-t border-white/20" />

              {PITCH_ROWS.map((rowKeys, rIdx) => (
                <div key={rIdx} className="flex justify-around items-start z-10">
                  {rowKeys.map((key) => {
                    const slot = slotOf(key);
                    const c = holder(key);
                    const isExtraSlot = key === "extra";
                    if (!c) {
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setPickerSlot(key)}
                          className="w-28 flex flex-col items-center hover:-translate-y-0.5 transition"
                        >
                          <div
                            className={`w-12 h-12 rounded-full border-2 border-dashed ${
                              isExtraSlot ? "border-amber-400/80 bg-amber-950/40" : "border-white/60 bg-slate-950/40"
                            } flex items-center justify-center text-lg font-bold text-white`}
                          >
                            +
                          </div>
                          <span
                            className={`mt-1 px-1.5 py-0.5 rounded bg-slate-950/80 text-[9px] font-bold ${
                              isExtraSlot ? "text-amber-300" : "text-emerald-300"
                            }`}
                          >
                            Choisir
                          </span>
                          <span
                            className={`mt-0.5 text-[9px] font-semibold uppercase tracking-wide ${
                              isExtraSlot ? "text-amber-300" : "text-emerald-200/90"
                            }`}
                          >
                            {slot.short || slot.label}
                          </span>
                        </button>
                      );
                    }
                    const p = byPid(c.pid);
                    const R = RARITIES[c.rarity];
                    const isCap = c.uid === currentUniverse.captain;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedCardState({ uid: c.uid, slot: key })}
                        className="w-28 flex flex-col items-center hover:-translate-y-0.5 transition"
                      >
                        <div
                          className={`w-12 h-12 rounded-full bg-slate-900 border-2 ${
                            isCap ? "border-amber-400 shadow-lg shadow-amber-500/30" : R.ring
                          } flex items-center justify-center text-[10px] font-extrabold text-white relative`}
                        >
                          {p.ab}
                          {isCap && (
                            <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-amber-400 text-slate-950 font-black text-[9px] flex items-center justify-center">
                              C
                            </span>
                          )}
                          {isExtraSlot && (
                            <span className="absolute -bottom-1 -right-1 px-1 rounded bg-amber-500 text-slate-950 font-black text-[7px]">
                              EXT
                            </span>
                          )}
                        </div>
                        <span className="mt-1 text-[10px] font-bold text-white truncate max-w-full">
                          {surname(p.name)}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded bg-slate-950/90 ${R.text} text-[9px] font-extrabold`}>
                          {cardScore(c)} • {R.label}
                        </span>
                        <span
                          className={`mt-0.5 text-[9px] font-semibold uppercase tracking-wide ${
                            isExtraSlot ? "text-amber-300" : "text-emerald-200/90"
                          }`}
                        >
                          {slot.short || slot.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="px-5">
              <button
                type="button"
                onClick={() => {
                  if (xvValidated) {
                    showToast("Votre sélection est déjà validée pour la J14");
                    return;
                  }
                  const missing = SLOTS.filter((s) => !holder(s.key));
                  if (missing.length) {
                    showToast(`Il manque : ${missing.map((s) => s.label.toLowerCase()).join(", ")}`, "rose");
                    return;
                  }
                  if (!currentUniverse.captain) {
                    showToast("Nommez un capitaine avant de valider", "amber");
                    return;
                  }
                  setXvValidated(true);
                  const capCard = cardByUid(currentUniverse.captain);
                  showToast(
                    `Équipe validée (${mode === "free" ? "Ligue Gratuite" : "Ligue Pro"}) • Score ${teamScore()} • Capitaine : ${
                      capCard ? byPid(capCard.pid).name : ""
                    }`
                  );
                }}
                className={`w-full py-3 rounded-xl font-extrabold text-xs tracking-wide transition ${
                  xvValidated
                    ? "bg-slate-800 text-emerald-400"
                    : "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
                }`}
              >
                {xvValidated ? "Sélection validée ✓" : "Valider mes 8 cartes"}
              </button>
            </div>
          </div>
        )}

        {/* =================================================================
            ÉCRAN 3 : BOUTIQUE DE PACKS & COLLECTION
        ================================================================== */}
        {screen === "mercato" && (
          <div className="px-5 flex-1 flex flex-col gap-3 overflow-hidden pb-20 pt-1">
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => navigate("dash")} className="text-slate-400 text-lg font-bold">
                ‹
              </button>
              <h2 className="text-sm font-extrabold text-white tracking-wide">BOUTIQUE</h2>
              <div className="text-right">
                <p className={`text-xs font-extrabold tabular-nums ${mode === "pro" ? "text-amber-300" : "text-emerald-400"}`}>
                  {mode === "pro" ? euro(proState.wallet) : tokens(freeState.wallet)}
                </p>
                <p className="text-[9px] text-slate-400">{mode === "pro" ? "solde réel" : "jetons"}</p>
              </div>
            </div>

            {/* Switch Mode Gratuit / Pro */}
            <div className="p-1 rounded-xl bg-slate-800/90 grid grid-cols-2 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => {
                  setMode("free");
                  setCollFilter("Tous");
                  showToast("Mode Gratuit : packs en jetons virtuels");
                }}
                className={`py-2 rounded-lg text-center transition ${
                  mode === "free" ? "bg-emerald-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Gratuit • Jetons
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("pro");
                  setCollFilter("Tous");
                  showToast("Mode Pro : packs en argent réel, collection séparée", "amber");
                }}
                className={`py-2 rounded-lg text-center transition ${
                  mode === "pro" ? "bg-amber-400 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Pro • Argent réel
              </button>
            </div>

            {/* Onglets Packs / Ma collection */}
            <div className="flex gap-5 border-b border-slate-800 text-xs font-bold">
              <button
                type="button"
                onClick={() => setShopTab("packs")}
                className={`pb-2 -mb-px border-b-2 transition ${
                  shopTab === "packs"
                    ? `text-white ${mode === "pro" ? "border-amber-400" : "border-emerald-500"}`
                    : "text-slate-400 border-transparent"
                }`}
              >
                Packs
              </button>
              <button
                type="button"
                onClick={() => setShopTab("coll")}
                className={`pb-2 -mb-px border-b-2 transition ${
                  shopTab === "coll"
                    ? `text-white ${mode === "pro" ? "border-amber-400" : "border-emerald-500"}`
                    : "text-slate-400 border-transparent"
                }`}
              >
                Ma collection{" "}
                <span className="ml-0.5 px-1.5 rounded-full bg-slate-800 text-[10px]">
                  {currentUniverse.cards.length}
                </span>
              </button>
            </div>

            {/* Vue Packs */}
            {shopTab === "packs" && (
              <div className="flex-1 flex flex-col gap-2.5 overflow-y-auto no-scrollbar">
                {mode === "pro" ? (
                  <div className="p-3 rounded-2xl bg-amber-400/10 border border-amber-400/40 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-white">Ligue Pro • cartes échangeables</p>
                      <p className="text-[10px] text-amber-300">
                        Limite du jour : {euro(PRO_DAILY_LIMIT - proState.spentToday)} restants
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProState((st) => ({ ...st, wallet: Math.round((st.wallet + 20) * 100) / 100 }));
                        showToast(`Solde rechargé : ${euro(proState.wallet + 20)}`, "amber");
                      }}
                      className="shrink-0 px-3 py-1.5 rounded-lg bg-slate-800 border border-amber-400/50 text-amber-300 text-[10px] font-extrabold"
                    >
                      + 20 € (démo)
                    </button>
                  </div>
                ) : (
                  <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-white">Bonus quotidien</p>
                      <p className="text-[10px] text-emerald-300">
                        {freeState.dailyClaimed ? "Revenez demain pour 1 000 jetons" : "1 000 jetons offerts chaque jour"}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={freeState.dailyClaimed}
                      onClick={() => {
                        setFreeState((st) => ({ ...st, dailyClaimed: true, wallet: st.wallet + 1000 }));
                        showToast("+1 000 jetons ajoutés");
                      }}
                      className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-extrabold ${
                        freeState.dailyClaimed ? "bg-slate-800 text-slate-500" : "bg-emerald-500 text-slate-950"
                      }`}
                    >
                      {freeState.dailyClaimed ? "Récupéré ✓" : "Récupérer"}
                    </button>
                  </div>
                )}

                {PACKS.map((pk) => {
                  const cost = mode === "pro" ? pk.price.pro : pk.price.free;
                  const afford = cost <= currentUniverse.wallet;
                  return (
                    <div
                      key={pk.id}
                      className="p-3 rounded-2xl bg-slate-800/70 border border-slate-700/80 flex items-center gap-3"
                    >
                      <div
                        className={`w-14 h-20 rounded-lg border-2 ${PACK_TONE[pk.tone]} flex flex-col items-center justify-center shrink-0 shadow-lg`}
                      >
                        <span className="text-sm font-black">XV</span>
                        <span className="text-[8px] font-bold mt-0.5 opacity-80">5 CARTES</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-extrabold text-white">{pk.name}</p>
                        <p className="text-[10px] text-slate-400">{pk.desc}</p>
                        <div className="mt-2 h-1.5 rounded-full overflow-hidden flex bg-slate-900">
                          {RARITY_ORDER.filter((r) => pk.odds[r]).map((r) => (
                            <span key={r} className={`${RARITIES[r].bar} h-full`} style={{ width: `${pk.odds[r]}%` }} />
                          ))}
                        </div>
                        <p className="mt-1 text-[9px] font-semibold">
                          {RARITY_ORDER.filter((r) => pk.odds[r]).map((r, i) => (
                            <React.Fragment key={r}>
                              {i > 0 && <span className="text-slate-600"> • </span>}
                              <span className={RARITIES[r].text}>
                                {RARITIES[r].short} {pk.odds[r]}%
                              </span>
                            </React.Fragment>
                          ))}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (mode === "pro") {
                            setConfirmPack(pk);
                            return;
                          }
                          const missing = pk.price.free - freeState.wallet;
                          if (missing > 0) {
                            showToast(`Il vous manque ${tokens(missing)} jetons`, "rose");
                            return;
                          }
                          buyPack(pk);
                        }}
                        className={`shrink-0 px-2.5 py-2 rounded-xl text-[11px] font-extrabold tabular-nums ${
                          afford
                            ? mode === "pro"
                              ? "bg-amber-400 text-slate-950"
                              : "bg-emerald-500 text-slate-950"
                            : "bg-slate-700 text-slate-400"
                        }`}
                      >
                        {mode === "pro" ? euro(pk.price.pro) : `${tokens(pk.price.free)} ◆`}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Vue Collection */}
            {shopTab === "coll" && (
              <div className="flex-1 flex flex-col gap-2.5 overflow-hidden">
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar text-[11px] font-bold shrink-0">
                  {[
                    { key: "Tous" as const, chip: "Tous" },
                    ...SLOTS.filter((s): s is { key: BaseSlotKey; label: string; chip: string } => s.key !== "extra"),
                  ].map((ch) => (
                    <button
                      key={ch.key}
                      type="button"
                      onClick={() => setCollFilter(ch.key)}
                      className={`shrink-0 whitespace-nowrap px-3 py-1 rounded-full transition ${
                        collFilter === ch.key ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {ch.chip}
                    </button>
                  ))}
                </div>

                {currentUniverse.cards.length === 0 ? (
                  <div className="py-10 flex flex-col items-center gap-3 text-center">
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Votre collection {mode === "pro" ? "Pro" : ""} est vide.
                      <br />
                      Ouvrez un pack pour obtenir vos 5 premières cartes.
                    </p>
                    <button
                      type="button"
                      onClick={() => setShopTab("packs")}
                      className={`px-4 py-2 rounded-xl ${
                        mode === "pro" ? "bg-amber-400" : "bg-emerald-500"
                      } text-slate-950 text-xs font-extrabold`}
                    >
                      Voir les packs
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2.5 overflow-y-auto no-scrollbar pb-2 pt-1 content-start">
                    {currentUniverse.cards
                      .filter((c) => collFilter === "Tous" || byPid(c.pid).slot === collFilter)
                      .sort((a, b) => Number(b.isNew) - Number(a.isNew) || rank(b.rarity) - rank(a.rarity) || cardScore(b) - cardScore(a))
                      .map((c) => {
                        const p = byPid(c.pid);
                        const R = RARITIES[c.rarity];
                        const activeSlot = assignedSlotOf(c);
                        return (
                          <button
                            key={c.uid}
                            type="button"
                            onClick={() => {
                              if (activeSlot) {
                                showToast(`${p.name} est déjà aligné (${slotOf(activeSlot).short || slotOf(activeSlot).label})`);
                                return;
                              }
                              const { prev, assignedSlot } = assignCard(c);
                              const targetLabel = assignedSlot === "extra" ? "en Extra ★" : `au poste ${slotOf(assignedSlot).label}`;
                              showToast(
                                prev
                                  ? `${surname(p.name)} (${R.label}) remplace ${surname(byPid(prev.pid).name)} ${targetLabel}`
                                  : `${p.name} aligné ${targetLabel}`
                              );
                            }}
                            className="text-left hover:-translate-y-0.5 transition"
                          >
                            <div
                              className={`relative w-full rounded-xl border-2 ${R.card} px-1.5 pt-1.5 pb-2 flex flex-col items-center text-center`}
                            >
                              {c.isNew && (
                                <span className="absolute -top-2 -right-1.5 px-1 rounded bg-emerald-500 text-slate-950 text-[8px] font-black">
                                  NEW
                                </span>
                              )}
                              <div className="w-full flex justify-between items-center">
                                <span className="text-[11px] font-black text-white">{cardScore(c)}</span>
                                <span className={`text-[8px] font-bold ${R.text}`}>{R.short}</span>
                              </div>
                              <div
                                className={`w-10 h-10 rounded-full bg-slate-950/60 border ${R.ring} flex items-center justify-center text-[9px] font-extrabold text-white mt-0.5`}
                              >
                                {p.ab}
                              </div>
                              <p className="mt-1 text-[10px] font-bold text-white truncate w-full">{surname(p.name)}</p>
                              <p className="text-[8px] text-slate-400 uppercase">
                                {p.club} • {slotOf(p.slot).short || slotOf(p.slot).label}
                              </p>
                              <p className={`mt-1 text-[8px] font-bold ${R.text}`}>
                                {R.label}
                                {c.serial ? ` ${c.serial}` : ""}
                              </p>
                              {activeSlot && (
                                <p className={`text-[8px] font-bold ${activeSlot === "extra" ? "text-amber-400" : "text-emerald-400"}`}>
                                  {activeSlot === "extra" ? "EXTRA ★" : "EN JEU"}
                                </p>
                              )}
                            </div>
                          </button>
                        );
                      })}
                  </div>
                )}
              </div>
            )}

            <p className="text-[9px] leading-snug text-slate-500 text-center">
              {mode === "pro"
                ? "Argent réel • Paiement simulé • 18+ • Limite de dépense quotidienne paramétrable"
                : "Jetons virtuels sans valeur monétaire • Cartes non échangeables"}
            </p>
          </div>
        )}

        {/* =================================================================
            ÉCRAN 4 : LIVE MATCH CENTER
        ================================================================== */}
        {screen === "live" && (
          <div className="px-5 flex-1 flex flex-col gap-3.5 overflow-y-auto pb-24 pt-1">
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => navigate("dash")} className="text-slate-400 text-lg font-bold">
                ‹
              </button>
              <div className="text-center">
                <h2 className="text-sm font-extrabold text-white">LIVE SCORE — J14</h2>
                <button
                  type="button"
                  onClick={() => {
                    if (liveState.minute >= 80) {
                      setLiveState((prev) => ({
                        ...prev,
                        minute: 68,
                        total: 214,
                        rank: 245,
                        gain: 3,
                        running: true,
                      }));
                    } else {
                      setLiveState((prev) => ({ ...prev, running: !prev.running }));
                    }
                  }}
                  className={`text-[10px] font-bold tracking-wider ${
                    liveState.minute >= 80
                      ? "text-slate-400"
                      : liveState.running
                      ? "text-rose-500 animate-pulse"
                      : "text-amber-400"
                  }`}
                >
                  {liveState.minute >= 80
                    ? "■ TERMINÉ • REJOUER"
                    : liveState.running
                    ? "● EN DIRECT"
                    : "❚❚ EN PAUSE"}
                </button>
              </div>
              <button
                type="button"
                onClick={() => showToast("Essai +10 • Passe déc. +4 • Franchissement +3 • Grattage +3 • Plaquage +1. Capitaine x2.")}
                className="w-6 h-6 rounded-full border border-slate-600 text-slate-400 text-xs flex items-center justify-center"
              >
                ?
              </button>
            </div>

            <div className="py-4 rounded-2xl bg-gradient-to-b from-emerald-500/15 to-slate-800/60 border border-emerald-500/30 text-center">
              <p className="text-xs font-medium text-slate-300">
                Points en direct <span className="text-slate-500">• {liveState.minute}&apos;</span>
              </p>
              <p className="text-4xl font-black text-emerald-400 mt-1 tracking-tight">{liveState.total} PTS ↑</p>
            </div>

            {(() => {
              const p = liveState.players[liveState.last];
              return (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-red-900 border border-red-400 flex items-center justify-center text-xs font-bold text-white">
                    {p.ini}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      {p.name} ({p.club}) : <span className="text-emerald-400">+{p.pts} pts</span>
                    </p>
                    <p className="text-[10px] text-slate-300">
                      🏉 {statsText(p.stats)}
                      {p.cap ? " (Cap. x2)" : ""}
                    </p>
                  </div>
                </div>
              );
            })()}

            <div className="flex flex-col gap-2.5">
              {liveState.players.map((pl, idx) => (
                <div
                  key={pl.name}
                  className={`p-3 rounded-2xl bg-slate-800/70 border ${
                    idx === liveState.last && liveState.running ? "border-emerald-500/50" : "border-slate-700/80"
                  } flex items-center justify-between transition`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full ${pl.colors[0]} border ${pl.colors[1]} flex items-center justify-center text-xs font-bold ${pl.colors[2]}`}
                    >
                      {pl.ini}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{pl.name}</p>
                      <p className="text-[10px] text-slate-400">
                        {pl.cap ? `${pl.club} • ${liveState.minute}' jouées` : `Live • ${statsText(pl.stats)}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-extrabold text-emerald-400">{pl.pts} pts</p>
                    <p className={`text-[10px] font-semibold ${liveState.minute >= 80 ? "text-slate-400" : "text-rose-400"}`}>
                      {liveState.minute >= 80 ? "Final" : "Live"}
                    </p>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => navigate("dash")}
                className="p-3.5 rounded-2xl bg-slate-800/90 border border-amber-500/30 flex items-center justify-between mt-1 text-left"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-amber-400 text-sm">★</span>
                  <div>
                    <p className="text-xs font-bold text-white">
                      Classement Live : <span className="text-emerald-400">+{liveState.gain} places</span>
                    </p>
                    <p className="text-[10px] text-slate-400">({liveState.rank}e classement général)</p>
                  </div>
                </div>
                <span className="text-slate-400 font-bold">›</span>
              </button>
            </div>
          </div>
        )}

        {/* =================================================================
            MODALES / BOTTOM SHEETS
        ================================================================== */}

        {/* Fiche joueur (Bottom Sheet) */}
        {selectedCard && selectedCardState && (
          <>
            <div onClick={() => setSelectedCardState(null)} className="fixed inset-0 z-40 bg-slate-950/70" />
            <div className="fixed inset-x-0 bottom-0 max-w-md mx-auto z-50 rounded-t-3xl bg-slate-900 border-t border-slate-700 px-5 pt-3 pb-6">
              <div className="mx-auto w-10 h-1 rounded-full bg-slate-700 mb-4" />
              {(() => {
                const p = byPid(selectedCard.pid);
                const R = RARITIES[selectedCard.rarity];
                const isCap = selectedCard.uid === currentUniverse.captain;
                const currentSlotOnPitch = selectedCardState.slot;
                return (
                  <>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-full bg-slate-800 border-2 ${
                          isCap ? "border-amber-400" : R.ring
                        } flex items-center justify-center text-xs font-extrabold text-white`}
                      >
                        {p.ab}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-extrabold text-white">{p.name}</p>
                        <p className="text-[11px] text-slate-400">
                          {p.club} • {p.pos}
                          {currentSlotOnPitch === "extra" ? " • Poste Extra ★" : ""}
                          {isCap ? " • Capitaine" : ""}
                        </p>
                      </div>
                      <p className="text-sm font-extrabold text-emerald-400">{cardScore(selectedCard)} pts</p>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                      <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                        <p className="text-[10px] text-slate-400">Forme</p>
                        <p className="text-xs font-bold text-amber-400">{p.form.toFixed(1)} ★</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                        <p className="text-[10px] text-slate-400">Pts / match</p>
                        <p className="text-xs font-bold text-white">{p.avg} pts</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                        <p className="text-[10px] text-slate-400">Rareté</p>
                        <p className={`text-xs font-bold ${R.text}`}>
                          {R.label} {selectedCard.serial}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedCardState(null)}
                        className="flex-1 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold"
                      >
                        Fermer
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCardState(null);
                          setPickerSlot(currentSlotOnPitch);
                        }}
                        className="flex-1 py-2.5 rounded-xl bg-slate-800 border border-emerald-500/50 text-emerald-400 text-xs font-bold"
                      >
                        Changer
                      </button>
                      <button
                        type="button"
                        disabled={isCap}
                        onClick={() => {
                          if (mode === "free") setFreeState((st) => ({ ...st, captain: selectedCard.uid }));
                          else setProState((st) => ({ ...st, captain: selectedCard.uid }));
                          setSelectedCardState(null);
                          setXvValidated(false);
                          showToast(`${p.name} est votre nouveau capitaine (x2)`, "amber");
                        }}
                        className={`flex-1 py-2.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold ${
                          isCap ? "opacity-40" : ""
                        }`}
                      >
                        {isCap ? "Capitaine" : "Capitaine x2"}
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          </>
        )}

        {/* Sélecteur de carte par poste (Gère aussi le poste Extra libre) */}
        {pickerSlot && (
          <>
            <div onClick={() => setPickerSlot(null)} className="fixed inset-0 z-40 bg-slate-950/70" />
            <div className="fixed inset-x-0 bottom-0 max-w-md mx-auto z-50 max-h-[75dvh] flex flex-col rounded-t-3xl bg-slate-900 border-t border-slate-700 px-5 pt-3 pb-6">
              <div className="mx-auto w-10 h-1 rounded-full bg-slate-700 mb-4 shrink-0" />
              <div className="flex items-center justify-between shrink-0">
                <div>
                  <p className="text-sm font-extrabold text-white">Choisir : {slotOf(pickerSlot).label}</p>
                  {pickerSlot === "extra" && (
                    <p className="text-[10px] text-amber-400 mt-0.5">
                      Poste libre : sélectionnez n&apos;importe quel joueur disponible
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setPickerSlot(null)}
                  className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold"
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 flex flex-col gap-2 overflow-y-auto no-scrollbar">
                {currentUniverse.cards
                  .filter((c) => pickerSlot === "extra" || byPid(c.pid).slot === pickerSlot)
                  .sort((a, b) => cardScore(b) - cardScore(a))
                  .map((c) => {
                    const p = byPid(c.pid);
                    const R = RARITIES[c.rarity];
                    const activeSlot = assignedSlotOf(c);
                    const isHere = activeSlot === pickerSlot;
                    const isElsewhere = activeSlot !== null && !isHere;
                    return (
                      <button
                        key={c.uid}
                        type="button"
                        disabled={isElsewhere}
                        onClick={() => {
                          if (!isHere && !isElsewhere) {
                            assignCard(c, pickerSlot);
                            showToast(
                              pickerSlot === "extra"
                                ? `${p.name} aligné en Extra ★ !`
                                : `${p.name} aligné !`
                            );
                          }
                          setPickerSlot(null);
                        }}
                        className={`p-2.5 rounded-xl bg-slate-800/80 border ${
                          isHere
                            ? "border-emerald-500/50"
                            : isElsewhere
                            ? "border-slate-800 opacity-50"
                            : "border-slate-700"
                        } flex items-center gap-3 text-left`}
                      >
                        <div
                          className={`w-10 h-12 rounded-lg border-2 ${R.card} flex items-center justify-center text-[10px] font-extrabold text-white shrink-0`}
                        >
                          {p.ab}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-white truncate">{p.name}</p>
                          <p className="text-[10px] text-slate-400">
                            {p.club} • {p.pos}
                          </p>
                          <p className={`text-[10px] font-bold ${R.text}`}>{R.label}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-black text-white">{cardScore(c)}</p>
                          <p
                            className={`text-[9px] font-bold ${
                              isHere
                                ? "text-emerald-400"
                                : isElsewhere
                                ? "text-slate-500"
                                : "text-slate-300"
                            }`}
                          >
                            {isHere
                              ? "SUR CE POSTE"
                              : isElsewhere
                              ? `DÉJÀ EN ${slotOf(activeSlot!).short || slotOf(activeSlot!).label}`.toUpperCase()
                              : "ALIGNER"}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                <button
                  type="button"
                  onClick={() => {
                    const label = slotOf(pickerSlot).label.toLowerCase();
                    setPickerSlot(null);
                    setShopTab("packs");
                    navigate("mercato");
                    showToast(`Ouvrez un pack pour enrichir votre poste ${label}`);
                  }}
                  className="mt-1 py-2.5 rounded-xl border border-dashed border-emerald-500/50 text-emerald-400 text-xs font-bold"
                >
                  Obtenir plus de cartes • Ouvrir un pack
                </button>
              </div>
            </div>
          </>
        )}

        {/* Confirmation d'achat Mode Pro */}
        {confirmPack && (
          <>
            <div onClick={() => setConfirmPack(null)} className="fixed inset-0 z-40 bg-slate-950/70" />
            <div className="fixed inset-x-0 bottom-0 max-w-md mx-auto z-50 rounded-t-3xl bg-slate-900 border-t border-amber-500/40 px-5 pt-3 pb-6">
              <div className="mx-auto w-10 h-1 rounded-full bg-slate-700 mb-4" />
              <p className="text-[10px] font-bold tracking-wider text-amber-400 uppercase">Argent réel</p>
              <h3 className="text-base font-extrabold text-white mt-0.5">Confirmer l&apos;achat</h3>
              <div className="mt-3 p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col gap-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Pack</span>
                  <span className="font-bold text-white">{confirmPack.name} • 5 cartes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Prix</span>
                  <span className="font-bold text-amber-300">{euro(confirmPack.price.pro)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Solde après achat</span>
                  <span className="font-bold text-white">
                    {proState.wallet >= confirmPack.price.pro
                      ? euro(proState.wallet - confirmPack.price.pro)
                      : `Solde insuffisant (${euro(proState.wallet)})`}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setConfirmPack(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const pack = confirmPack;
                    if (proState.wallet < pack.price.pro) {
                      setProState((st) => ({ ...st, wallet: Math.round((st.wallet + 20) * 100) / 100 }));
                      showToast("Solde rechargé de 20 € (démo)", "amber");
                      return;
                    }
                    setConfirmPack(null);
                    buyPack(pack);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-extrabold"
                >
                  {proState.wallet >= confirmPack.price.pro ? `Payer ${euro(confirmPack.price.pro)}` : "Recharger 20 €"}
                </button>
              </div>
            </div>
          </>
        )}

        {/* Écran d'ouverture de Pack */}
        {openingPack && (
          <div className="fixed inset-0 max-w-md mx-auto z-[60] bg-slate-950/95 flex flex-col items-center px-5 pt-14 pb-8">
            <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              {mode === "pro" ? "Ligue Pro • cartes échangeables" : "Ligue Gratuite"}
            </p>
            <h3 className="text-lg font-black text-white mt-1">{openingPack.pack.name}</h3>
            <p className="text-[11px] text-slate-400 mt-1 text-center">Touchez une carte pour la révéler</p>

            <div className="mt-6 w-full flex flex-wrap justify-center gap-3">
              {openingPack.cards.map((c, idx) => {
                const isRevealed = revealedIndices.includes(idx);
                if (!isRevealed) {
                  return (
                    <button
                      key={c.uid}
                      type="button"
                      onClick={() => revealCard(idx)}
                      className="w-[30%] aspect-[3/4] rounded-xl border-2 border-slate-600 bg-slate-800 flex flex-col items-center justify-center gap-1 hover:border-slate-400 transition"
                    >
                      <span className="text-lg font-black text-slate-500">XV</span>
                      <span className="text-[9px] font-bold text-slate-500">{idx + 1}/5</span>
                    </button>
                  );
                }
                const p = byPid(c.pid);
                const R = RARITIES[c.rarity];
                return (
                  <div key={c.uid} className="w-[30%] flip-in">
                    <div
                      className={`relative w-full rounded-xl border-2 ${R.card} px-1.5 pt-1.5 pb-2 flex flex-col items-center text-center`}
                    >
                      <div className="w-full flex justify-between items-center">
                        <span className="text-[11px] font-black text-white">{cardScore(c)}</span>
                        <span className={`text-[8px] font-bold ${R.text}`}>{R.short}</span>
                      </div>
                      <div
                        className={`w-10 h-10 rounded-full bg-slate-950/60 border ${R.ring} flex items-center justify-center text-[9px] font-extrabold text-white mt-0.5`}
                      >
                        {p.ab}
                      </div>
                      <p className="mt-1 text-[10px] font-bold text-white truncate w-full">{surname(p.name)}</p>
                      <p className="text-[8px] text-slate-400 uppercase">{p.club}</p>
                      <p className={`mt-1 text-[8px] font-bold ${R.text}`}>{R.label}</p>
                    </div>
                    <p
                      className={`mt-1 text-center text-[8px] font-bold ${
                        c.dup ? "text-slate-400" : "text-emerald-400"
                      }`}
                    >
                      {c.dup ? "DOUBLON" : "NOUVELLE"}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto w-full flex gap-2">
              {revealedIndices.length < openingPack.cards.length && (
                <button
                  type="button"
                  onClick={revealAllCards}
                  className="flex-1 py-3 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold"
                >
                  Tout révéler
                </button>
              )}
              <button
                type="button"
                onClick={closeOpening}
                className="flex-1 py-3 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold"
              >
                Voir ma collection
              </button>
            </div>
          </div>
        )}

        {/* =================================================================
            BARRE DE NAVIGATION FIXE EN BAS (MOBILE TAB BAR)
        ================================================================== */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md px-6 py-3 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 flex justify-between items-center text-[10px] font-semibold z-30">
          <button
            type="button"
            onClick={() => navigate("dash")}
            className={`flex flex-col items-center gap-1 ${
              screen === "dash" ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            <span className={`w-5 h-5 rounded flex items-center justify-center ${screen === "dash" ? "bg-emerald-500/20" : ""}`}>
              ⌂
            </span>
            <span>Accueil</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("xv")}
            className={`flex flex-col items-center gap-1 ${
              screen === "xv" ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            <span className={`w-5 h-5 rounded flex items-center justify-center ${screen === "xv" ? "bg-emerald-500/20" : ""}`}>
              EQ
            </span>
            <span>Mon équipe</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("mercato")}
            className={`flex flex-col items-center gap-1 ${
              screen === "mercato" ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            <span className={`w-5 h-5 rounded flex items-center justify-center ${screen === "mercato" ? "bg-emerald-500/20" : ""}`}>
              ▣
            </span>
            <span>Packs</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("live")}
            className={`flex flex-col items-center gap-1 ${
              screen === "live" ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            <span className={`w-5 h-5 rounded flex items-center justify-center ${screen === "live" ? "bg-emerald-500/20" : ""}`}>
              ●
            </span>
            <span>Live</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
