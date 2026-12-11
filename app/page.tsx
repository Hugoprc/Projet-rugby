"use client";

import React, { useState } from "react";

type Screen = "dashboard" | "pitch" | "mercato" | "live";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [rosterTab, setRosterTab] = useState<"titulaires" | "remplacants">("titulaires");

  const pitchRows = [
    [
      { code: "BAI", num: "1", price: "12.5 M€", ring: "border-red-500" },
      { code: "MAU", num: "2", price: "11.0 M€", ring: "border-red-500" },
      { code: "ATO", num: "3", price: "10.5 M€", ring: "border-sky-400" },
    ],
    [
      { code: "FLA", num: "4", price: "13.5 M€", ring: "border-red-500" },
      { code: "WOK", num: "5", price: "12.0 M€", ring: "border-amber-400" },
    ],
    [
      { code: "CRO", num: "6", price: "11.5 M€", ring: "border-red-500" },
      { code: "ALD", num: "8", price: "15.2 M€", ring: "border-amber-400" },
      { code: "OLL", num: "7", price: "13.0 M€", ring: "border-red-600" },
    ],
    [
      { code: "DUP", num: "9", price: "18.5 M€", ring: "border-amber-400", captain: true },
      { code: "JAL", num: "10", price: "15.5 M€", ring: "border-rose-400" },
      { code: "DAN", num: "12", price: "12.5 M€", ring: "border-sky-400" },
    ],
    [
      { code: "LBB", num: "11", price: "14.0 M€", ring: "border-rose-400" },
      { code: "RAM", num: "15", price: "16.5 M€", ring: "border-red-500" },
      { code: "PEN", num: "14", price: "16.0 M€", ring: "border-rose-400" },
    ],
  ];

  const marketPlayers = [
    { id: "AD", name: "Antoine Dupont", role: "ST • Demi de mêlée (9)", form: "8.8", price: "18.5 M€", owned: true, color: "bg-red-950 border-red-500/50 text-red-300" },
    { id: "GA", name: "Grégory Alldritt", role: "SR • Troisième ligne (8)", form: "8.4", price: "15.2 M€", owned: false, color: "bg-sky-950 border-sky-500/50 text-sky-300" },
    { id: "DP", name: "Damian Penaud", role: "UBB • Ailier (14)", form: "8.6", price: "16.0 M€", owned: false, color: "bg-rose-950 border-rose-500/50 text-rose-300" },
    { id: "RN", name: "Romain Ntamack", role: "ST • Ouvreur (10)", form: "7.9", price: "14.1 M€", owned: false, color: "bg-red-950 border-red-500/50 text-red-300" },
  ];

  const liveStats = [
    { id: "AD", name: "Antoine Dupont", detail: "ST • 68' jouées (Cap. x2)", pts: "34 pts", color: "bg-red-950 border-red-500 text-red-300" },
    { id: "DP", name: "Damian Penaud", detail: "Live • 1 essai, 3 franchissements", pts: "22 pts", color: "bg-rose-950 border-rose-500 text-rose-300" },
    { id: "GA", name: "Grégory Alldritt", detail: "Live • 12 plaquages, 2 grattages", pts: "18 pts", color: "bg-sky-950 border-sky-500 text-sky-300" },
  ];

  return (
    <main className="min-h-screen bg-[#080E1A] text-slate-50 flex flex-col items-center justify-center p-4 sm:p-8 font-sans">
      {/* Sélecteur rapide d'écrans au-dessus du téléphone */}
      <div className="mb-5 flex flex-wrap justify-center gap-2">
        {(
          [
            { key: "dashboard", label: "1. Accueil" },
            { key: "pitch", label: "2. Mon XV" },
            { key: "mercato", label: "3. Mercato" },
            { key: "live", label: "4. Live Match" },
          ] as { key: Screen; label: string }[]
        ).map((item) => (
          <button
            key={item.key}
            onClick={() => setScreen(item.key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
              screen === item.key
                ? "bg-emerald-500 text-slate-950"
                : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Châssis Mobile (390 x 844) */}
      <div className="w-full max-w-[390px] h-[820px] bg-[#0F172A] rounded-[44px] border-[6px] border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Status Bar */}
        <div className="px-7 pt-4 pb-2 flex justify-between items-center text-xs font-semibold text-white">
          <span>9:41</span>
          <div className="w-24 h-5 bg-black rounded-full" />
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-2.5 bg-white rounded-sm inline-block" />
            <span className="w-4 h-2.5 bg-white rounded-sm inline-block" />
          </div>
        </div>

        {/* ÉCRAN 1 : ACCUEIL */}
        {screen === "dashboard" && (
          <div className="px-5 flex-1 flex flex-col gap-4 overflow-y-auto py-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-300 flex items-center justify-center font-bold text-slate-950 text-sm">
                  AR
                </div>
                <span className="font-bold text-sm text-white">Arnaud</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1.5 rounded-full bg-slate-800 border border-amber-500/30 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="text-xs font-bold text-amber-300">12.4 M€</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300">
                  0
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-slate-800 to-slate-800 border border-amber-500/40 text-center">
              <p className="text-xs font-extrabold tracking-wider text-white uppercase">JOURNÉE 14 — TOP 14</p>
              <p className="text-xs font-medium text-amber-400 mt-1">
                Fin des transferts dans <span className="font-bold">1j 04h 22m</span>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-400">Classement en direct</p>
                <p className="text-base font-bold text-white mt-0.5">4e / 24 • Ligue des Copains</p>
              </div>
              <span className="text-slate-400 text-lg font-bold">›</span>
            </div>

            <div
              onClick={() => setScreen("live")}
              className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex items-center justify-between cursor-pointer hover:border-emerald-500/40"
            >
              <div>
                <p className="text-[11px] text-slate-400">Points Journée 14</p>
                <p className="text-xl font-extrabold text-emerald-400 mt-0.5">214 pts</p>
              </div>
              <span className="text-slate-400 text-lg font-bold">›</span>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-300 mb-2">Matchs de la journée</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex flex-col items-center">
                  <div className="flex items-center gap-2 my-1">
                    <span className="w-8 h-8 rounded-full bg-red-950 border border-red-500 text-[10px] font-extrabold text-red-400 flex items-center justify-center">ST</span>
                    <span className="text-[10px] font-bold text-slate-500">VS</span>
                    <span className="w-8 h-8 rounded-full bg-rose-950 border border-rose-400 text-[10px] font-extrabold text-rose-300 flex items-center justify-center">UBB</span>
                  </div>
                  <p className="text-xs font-bold text-white mt-1">ST vs UBB</p>
                  <p className="text-[10px] text-emerald-400 font-medium">Sam. 15:00</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex flex-col items-center">
                  <div className="flex items-center gap-2 my-1">
                    <span className="w-8 h-8 rounded-full bg-amber-950 border border-amber-400 text-[10px] font-extrabold text-amber-300 flex items-center justify-center">ASM</span>
                    <span className="text-[10px] font-bold text-slate-500">VS</span>
                    <span className="w-8 h-8 rounded-full bg-red-950 border border-red-600 text-[10px] font-extrabold text-red-400 flex items-center justify-center">RCT</span>
                  </div>
                  <p className="text-xs font-bold text-white mt-1">ASM vs RCT</p>
                  <p className="text-[10px] text-slate-400 font-medium">Sam. 17:00</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-300 mb-2">Actions rapides</p>
              <div className="grid grid-cols-4 gap-2">
                <button onClick={() => setScreen("pitch")} className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 flex flex-col items-center gap-1">
                  <span className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs">XV</span>
                  <span className="text-[10px] text-slate-300">Mon XV</span>
                </button>
                <button onClick={() => setScreen("mercato")} className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 flex flex-col items-center gap-1">
                  <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">⇄</span>
                  <span className="text-[10px] text-slate-300">Mercato</span>
                </button>
                <button onClick={() => setScreen("live")} className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 flex flex-col items-center gap-1">
                  <span className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs">●</span>
                  <span className="text-[10px] text-slate-300">Live</span>
                </button>
                <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 flex flex-col items-center gap-1">
                  <span className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">★</span>
                  <span className="text-[10px] text-slate-300">Ligues</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ÉCRAN 2 : MON XV */}
        {screen === "pitch" && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="px-5 flex items-center justify-between">
              <button onClick={() => setScreen("dashboard")} className="text-slate-400 text-lg font-bold">‹</button>
              <div className="text-center">
                <h2 className="text-sm font-extrabold text-white">MON XV • J14</h2>
                <p className="text-[11px] font-medium text-emerald-400">Budget: 96.5 M€ / 100 M€</p>
              </div>
              <span className="w-6 h-6 rounded-full border border-slate-600 text-slate-400 text-xs flex items-center justify-center">?</span>
            </div>

            <div className="mx-5 mt-3 p-1 rounded-xl bg-slate-800 grid grid-cols-2 text-xs font-bold">
              <button
                onClick={() => setRosterTab("titulaires")}
                className={`py-1.5 rounded-lg ${rosterTab === "titulaires" ? "bg-emerald-500 text-slate-950" : "text-slate-400"}`}
              >
                Titulaires (15)
              </button>
              <button
                onClick={() => setRosterTab("remplacants")}
                className={`py-1.5 rounded-lg ${rosterTab === "remplacants" ? "bg-emerald-500 text-slate-950" : "text-slate-400"}`}
              >
                Remplaçants (3)
              </button>
            </div>

            <div
              style={{
                background: "repeating-linear-gradient(to bottom, #155734 0px, #155734 38px, #19663D 38px, #19663D 76px)",
              }}
              className="mx-4 my-3 flex-1 rounded-2xl border-2 border-white/25 relative flex flex-col justify-between py-3 px-2 overflow-hidden"
            >
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/40" />
              {pitchRows.map((row, idx) => (
                <div key={idx} className="flex justify-around items-center z-10">
                  {row.map((p) => (
                    <div key={p.num} className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full bg-slate-900 border-2 ${p.ring} flex items-center justify-center text-[10px] font-bold text-white relative`}>
                        {p.code}
                        {p.captain && (
                          <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-amber-400 text-slate-950 font-black text-[9px] flex items-center justify-center">
                            C
                          </span>
                        )}
                        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-700 text-[9px] flex items-center justify-center">
                          {p.num}
                        </span>
                      </div>
                      <span
                        className={`mt-1 px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          p.captain ? "bg-amber-400 text-slate-950" : "bg-slate-950/90 text-white"
                        }`}
                      >
                        {p.price}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="px-5 mb-2">
              <button className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs">
                Valider mon XV
              </button>
            </div>
          </div>
        )}

        {/* ÉCRAN 3 : MERCATO */}
        {screen === "mercato" && (
          <div className="px-5 flex-1 flex flex-col gap-3 overflow-y-auto">
            <div className="flex items-center justify-between">
              <button onClick={() => setScreen("dashboard")} className="text-slate-400 text-lg font-bold">‹</button>
              <h2 className="text-sm font-extrabold text-white">MERCATO</h2>
              <div className="text-right">
                <p className="text-xs font-extrabold text-emerald-400">3.5 M€</p>
                <p className="text-[9px] text-slate-400">restants</p>
              </div>
            </div>

            <div className="px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-400">
              🔍 Rechercher un joueur, club...
            </div>

            <div className="flex gap-1.5 overflow-x-auto text-[11px] font-bold pb-1">
              <span className="px-3 py-1 rounded-full bg-emerald-500 text-slate-950">Tous</span>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300">Avants</span>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300">Demis</span>
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300">3/4</span>
            </div>

            <div className="flex flex-col gap-2.5">
              {marketPlayers.map((pl) => (
                <div key={pl.name} className="p-3 rounded-2xl bg-slate-800/70 border border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center font-extrabold text-xs ${pl.color}`}>
                      {pl.id}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{pl.name}</p>
                      <p className="text-[10px] text-slate-400">{pl.role}</p>
                      <p className="text-[10px] font-semibold text-amber-400 mt-0.5">Forme: {pl.form} ★</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-extrabold ${pl.owned ? "text-white" : "text-emerald-400"}`}>{pl.price}</p>
                    {pl.owned ? (
                      <span className="mt-1.5 inline-block px-3 py-1 rounded-lg bg-slate-700 text-slate-300 text-[10px] font-bold">
                        DÉTENU
                      </span>
                    ) : (
                      <button className="mt-1.5 inline-block px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[10px] font-extrabold">
                        ACHETER
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ÉCRAN 4 : LIVE MATCH */}
        {screen === "live" && (
          <div className="px-5 flex-1 flex flex-col gap-3.5 overflow-y-auto">
            <div className="flex items-center justify-between">
              <button onClick={() => setScreen("dashboard")} className="text-slate-400 text-lg font-bold">‹</button>
              <div className="text-center">
                <h2 className="text-sm font-extrabold text-white">LIVE SCORE — J14</h2>
                <p className="text-[10px] font-bold text-rose-500">● EN DIRECT</p>
              </div>
              <span className="w-6 h-6 rounded-full border border-slate-600 text-slate-400 text-xs flex items-center justify-center">?</span>
            </div>

            <div className="py-4 rounded-2xl bg-gradient-to-b from-emerald-500/15 to-slate-800/60 border border-emerald-500/30 text-center">
              <p className="text-xs text-slate-300">Points en direct</p>
              <p className="text-4xl font-black text-emerald-400 mt-1">214 PTS ↑</p>
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-red-900 border border-red-400 flex items-center justify-center text-xs font-bold text-white">AD</div>
              <div>
                <p className="text-xs font-bold text-white">
                  Antoine Dupont (ST) : <span className="text-emerald-400">+34 pts</span>
                </p>
                <p className="text-[10px] text-slate-300">🏉 1 essai, 2 passes décisives (Cap. x2)</p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              {liveStats.map((st) => (
                <div key={st.name} className="p-3 rounded-2xl bg-slate-800/70 border border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full border flex items-center justify-center text-xs font-bold ${st.color}`}>
                      {st.id}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{st.name}</p>
                      <p className="text-[10px] text-slate-400">{st.detail}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-extrabold text-emerald-400">{st.pts}</p>
                    <p className="text-[10px] font-semibold text-rose-400">Live</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Tab Bar Interactive */}
        <div className="px-6 py-3.5 bg-slate-900/95 border-t border-slate-800 flex justify-between items-center text-[10px] font-semibold">
          <button
            onClick={() => setScreen("dashboard")}
            className={`flex flex-col items-center gap-1 ${screen === "dashboard" ? "text-emerald-400" : "text-slate-500"}`}
          >
            <span className="w-5 h-5 flex items-center justify-center">⌂</span>
            <span>Accueil</span>
          </button>
          <button
            onClick={() => setScreen("pitch")}
            className={`flex flex-col items-center gap-1 ${screen === "pitch" ? "text-emerald-400" : "text-slate-500"}`}
          >
            <span className="w-5 h-5 flex items-center justify-center">XV</span>
            <span>Mon XV</span>
          </button>
          <button
            onClick={() => setScreen("mercato")}
            className={`flex flex-col items-center gap-1 ${screen === "mercato" ? "text-emerald-400" : "text-slate-500"}`}
          >
            <span className="w-5 h-5 flex items-center justify-center">⇄</span>
            <span>Mercato</span>
          </button>
          <button
            onClick={() => setScreen("live")}
            className={`flex flex-col items-center gap-1 ${screen === "live" ? "text-emerald-400" : "text-slate-500"}`}
          >
            <span className="w-5 h-5 flex items-center justify-center">●</span>
            <span>Live</span>
          </button>
        </div>
      </div>
    </main>
  );
}
