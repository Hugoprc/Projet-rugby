"use client";

import React, { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "pitch" | "mercato" | "live">("dashboard");
  const [rosterView, setRosterView] = useState<"titulaires" | "remplacants">("titulaires");

  return (
    <div className="min-h-screen bg-[#080E1A] text-[#F8FAFC] p-6 md:p-12 overflow-x-auto font-sans">
      {/* HEADER DU CANEVAS */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-800 min-w-[360px]">
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-white">
            XV FANTASY — Rugby Manager & Player Marketplace
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Prototype UI/UX • Mobile App (390×844) • v1.2 Design System
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-emerald-400">
            #10B981 Neon Emerald
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-slate-300">
            #0F172A Deep Navy
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-amber-400">
            #F59E0B Captain Gold
          </span>
        </div>
      </div>

      {/* GRILLE DES 4 ÉCRANS */}
      <div className="flex gap-10 items-start">
        {/* =========================================================
             ÉCRAN 1 : ACCUEIL / DASHBOARD
        ========================================================== */}
        <div className="flex flex-col items-center shrink-0">
          <div className="w-[390px] h-[844px] bg-[#0F172A] rounded-[44px] border-[6px] border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden relative">
            {/* Status Bar */}
            <div className="px-7 pt-4 pb-2 flex justify-between items-center text-xs font-semibold text-white">
              <span>9:41</span>
              <div className="w-24 h-5 bg-black rounded-full" />
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-2.5 bg-white rounded-sm inline-block" />
                <span className="w-4 h-2.5 bg-white rounded-sm inline-block" />
              </div>
            </div>

            {/* Contenu principal */}
            <div className="px-5 flex-1 flex flex-col gap-4 overflow-hidden">
              {/* Top Bar Utilisateur */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-300 flex items-center justify-center font-bold text-slate-950 text-sm">
                    AR
                  </div>
                  <span className="font-bold text-sm text-white">Arnaud</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1.5 rounded-full bg-slate-800/90 border border-amber-500/30 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="text-xs font-bold text-amber-300">12.4 M€</span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-bold text-slate-300">
                    0
                  </div>
                </div>
              </div>

              {/* Bannière Gameweek */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-slate-800 to-slate-800 border border-amber-500/40 text-center">
                <p className="text-xs font-extrabold tracking-wider text-white uppercase">
                  JOURNÉE 14 — TOP 14
                </p>
                <p className="text-xs font-medium text-amber-400 mt-1">
                  Fin des transferts dans <span className="font-bold">1j 04h 22m</span>
                </p>
              </div>

              {/* Carte Classement Ligue */}
              <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-medium text-slate-400">Classement en direct</p>
                  <p className="text-base font-bold text-white mt-0.5">
                    4e / 24 • <span className="text-slate-300 font-semibold">Ligue des Copains</span>
                  </p>
                </div>
                <span className="text-slate-400 text-lg font-bold">›</span>
              </div>

              {/* Carte Points GW */}
              <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-medium text-slate-400">Points Journée 14</p>
                  <p className="text-xl font-extrabold text-emerald-400 mt-0.5">142 pts</p>
                </div>
                <span className="text-slate-400 text-lg font-bold">›</span>
              </div>

              {/* Matchs en cours / à venir */}
              <div>
                <p className="text-xs font-bold text-slate-300 mb-2.5">Matchs de la journée</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex flex-col items-center">
                    <div className="flex items-center gap-2.5 my-1">
                      <span className="w-8 h-8 rounded-full bg-red-950 border border-red-500 text-[10px] font-extrabold text-red-400 flex items-center justify-center">
                        ST
                      </span>
                      <span className="text-[10px] font-bold text-slate-500">VS</span>
                      <span className="w-8 h-8 rounded-full bg-rose-950 border border-rose-400 text-[10px] font-extrabold text-rose-300 flex items-center justify-center">
                        UBB
                      </span>
                    </div>
                    <p className="text-xs font-bold text-white mt-1.5">ST vs UBB</p>
                    <p className="text-[10px] text-emerald-400 font-medium mt-0.5">Sam. 15:00</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex flex-col items-center">
                    <div className="flex items-center gap-2.5 my-1">
                      <span className="w-8 h-8 rounded-full bg-amber-950 border border-amber-400 text-[10px] font-extrabold text-amber-300 flex items-center justify-center">
                        ASM
                      </span>
                      <span className="text-[10px] font-bold text-slate-500">VS</span>
                      <span className="w-8 h-8 rounded-full bg-red-950 border border-red-600 text-[10px] font-extrabold text-red-400 flex items-center justify-center">
                        RCT
                      </span>
                    </div>
                    <p className="text-xs font-bold text-white mt-1.5">ASM vs RCT</p>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Sam. 17:00</p>
                  </div>
                </div>
              </div>

              {/* Accès rapides */}
              <div>
                <p className="text-xs font-bold text-slate-300 mb-2.5">Actions rapides</p>
                <div className="grid grid-cols-4 gap-2">
                  <button
                    onClick={() => setActiveTab("pitch")}
                    className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5 hover:border-emerald-500/50 transition"
                  >
                    <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs">
                      XV
                    </div>
                    <span className="text-[10px] font-medium text-slate-300">Mon XV</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("mercato")}
                    className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5 hover:border-emerald-500/50 transition"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                      ⇄
                    </div>
                    <span className="text-[10px] font-medium text-slate-300">Mercato</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("live")}
                    className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5 hover:border-emerald-500/50 transition"
                  >
                    <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs">
                      ●
                    </div>
                    <span className="text-[10px] font-medium text-slate-300">Live</span>
                  </button>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col items-center gap-1.5">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
                      ★
                    </div>
                    <span className="text-[10px] font-medium text-slate-300">Ligues</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Tab Bar */}
            <div className="px-6 py-3.5 bg-slate-900/95 border-t border-slate-800 flex justify-between items-center text-[10px] font-semibold">
              <div className="flex flex-col items-center gap-1 text-emerald-400">
                <span className="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center">⌂</span>
                <span>Accueil</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-slate-500">
                <span className="w-5 h-5 flex items-center justify-center">⇄</span>
                <span>Mercato</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-slate-500">
                <span className="w-5 h-5 flex items-center justify-center">⏱</span>
                <span>Live Match</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-slate-500">
                <span className="w-5 h-5 flex items-center justify-center">🏆</span>
                <span>Ligues</span>
              </div>
            </div>
          </div>
          <span className="mt-4 text-xs font-bold tracking-wider text-slate-400 uppercase">
            ACCUEIL / DASHBOARD
          </span>
        </div>

        {/* =========================================================
             ÉCRAN 2 : MON XV (COMPOSITION TERRAIN)
        ========================================================== */}
        <div className="flex flex-col items-center shrink-0">
          <div className="w-[390px] h-[844px] bg-[#0F172A] rounded-[44px] border-[6px] border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden relative">
            {/* Status Bar */}
            <div className="px-7 pt-4 pb-2 flex justify-between items-center text-xs font-semibold text-white">
              <span>9:41</span>
              <div className="w-24 h-5 bg-black rounded-full" />
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-2.5 bg-white rounded-sm inline-block" />
                <span className="w-4 h-2.5 bg-white rounded-sm inline-block" />
              </div>
            </div>

            {/* Header Écran */}
            <div className="px-5 flex items-center justify-between">
              <span className="text-slate-400 text-lg font-bold">‹</span>
              <div className="text-center">
                <h2 className="text-sm font-extrabold text-white">MON XV • J14</h2>
                <p className="text-[11px] font-medium text-emerald-400">Budget: 96.5 M€ / 100 M€</p>
              </div>
              <span className="w-6 h-6 rounded-full border border-slate-600 text-slate-400 text-xs flex items-center justify-center">
                ?
              </span>
            </div>

            {/* Switch Titulaires / Remplaçants */}
            <div className="mx-5 mt-3 p-1 rounded-xl bg-slate-800/90 grid grid-cols-2 text-xs font-bold">
              <button
                onClick={() => setRosterView("titulaires")}
                className={`py-1.5 rounded-lg text-center transition ${
                  rosterView === "titulaires" ? "bg-emerald-500 text-slate-950" : "text-slate-400"
                }`}
              >
                Titulaires (15)
              </button>
              <button
                onClick={() => setRosterView("remplacants")}
                className={`py-1.5 rounded-lg text-center transition ${
                  rosterView === "remplacants" ? "bg-emerald-500 text-slate-950" : "text-slate-400"
                }`}
              >
                Remplaçants (3)
              </button>
            </div>

            {/* Terrain de Rugby Vertical */}
            <div
              style={{
                background:
                  "repeating-linear-gradient(to bottom, #155734 0px, #155734 38px, #19663D 38px, #19663D 76px)",
              }}
              className="mx-4 my-3 flex-1 rounded-2xl border-2 border-white/25 relative flex flex-col justify-between py-3 px-2 overflow-hidden"
            >
              {/* Lignes blanches du terrain */}
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/40" />
              <div className="absolute inset-x-0 top-1/4 border-t border-white/20" />
              <div className="absolute inset-x-0 bottom-1/4 border-t border-white/20" />

              {/* Ligne 1 : Avants (1, 2, 3) */}
              <div className="flex justify-around items-center z-10">
                {[
                  { code: "BAI", num: "1", price: "12.5 M€", border: "border-red-500" },
                  { code: "MAU", num: "2", price: "11.0 M€", border: "border-red-500" },
                  { code: "ATO", num: "3", price: "10.5 M€", border: "border-sky-400" },
                ].map((p) => (
                  <div key={p.num} className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full bg-slate-900 border-2 ${p.border} flex items-center justify-center text-[10px] font-bold text-white relative`}
                    >
                      {p.code}
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-700 text-[9px] flex items-center justify-center">
                        {p.num}
                      </span>
                    </div>
                    <span className="mt-1 px-1.5 py-0.5 rounded bg-slate-950/90 text-[9px] font-bold text-white">
                      {p.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Ligne 2 : Deuxième ligne (4, 5) */}
              <div className="flex justify-center gap-12 items-center z-10">
                {[
                  { code: "FLA", num: "4", price: "13.5 M€", border: "border-red-500" },
                  { code: "WOK", num: "5", price: "12.0 M€", border: "border-amber-400" },
                ].map((p) => (
                  <div key={p.num} className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full bg-slate-900 border-2 ${p.border} flex items-center justify-center text-[10px] font-bold text-white relative`}
                    >
                      {p.code}
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-700 text-[9px] flex items-center justify-center">
                        {p.num}
                      </span>
                    </div>
                    <span className="mt-1 px-1.5 py-0.5 rounded bg-slate-950/90 text-[9px] font-bold text-white">
                      {p.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Ligne 3 : Troisième ligne (6, 8, 7) */}
              <div className="flex justify-around items-center z-10">
                {[
                  { code: "CRO", num: "6", price: "11.5 M€", border: "border-red-500" },
                  { code: "ALD", num: "8", price: "15.2 M€", border: "border-amber-400" },
                  { code: "OLL", num: "7", price: "13.0 M€", border: "border-red-600" },
                ].map((p) => (
                  <div key={p.num} className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full bg-slate-900 border-2 ${p.border} flex items-center justify-center text-[10px] font-bold text-white relative`}
                    >
                      {p.code}
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-700 text-[9px] flex items-center justify-center">
                        {p.num}
                      </span>
                    </div>
                    <span className="mt-1 px-1.5 py-0.5 rounded bg-slate-950/90 text-[9px] font-bold text-white">
                      {p.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Ligne 4 : Charnière & Centres (9 Capitaine, 10, 12) */}
              <div className="flex justify-around items-center z-10">
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full bg-slate-900 border-2 border-amber-400 flex items-center justify-center text-[10px] font-extrabold text-white relative shadow-lg shadow-amber-500/30">
                    DUP
                    <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-amber-400 text-slate-950 font-black text-[9px] flex items-center justify-center">
                      C
                    </span>
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-700 text-[9px] flex items-center justify-center">
                      9
                    </span>
                  </div>
                  <span className="mt-1 px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-extrabold">
                    18.5 M€
                  </span>
                </div>

                {[
                  { code: "JAL", num: "10", price: "15.5 M€", border: "border-rose-400" },
                  { code: "DAN", num: "12", price: "12.5 M€", border: "border-sky-400" },
                ].map((p) => (
                  <div key={p.num} className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full bg-slate-900 border-2 ${p.border} flex items-center justify-center text-[10px] font-bold text-white relative`}
                    >
                      {p.code}
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-700 text-[9px] flex items-center justify-center">
                        {p.num}
                      </span>
                    </div>
                    <span className="mt-1 px-1.5 py-0.5 rounded bg-slate-950/90 text-[9px] font-bold text-white">
                      {p.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* Ligne 5 : Triangle arrière (11, 15, 14) */}
              <div className="flex justify-between px-3 items-center z-10">
                {[
                  { code: "LBB", num: "11", price: "14.0 M€", border: "border-rose-400" },
                  { code: "RAM", num: "15", price: "16.5 M€", border: "border-red-500" },
                  { code: "PEN", num: "14", price: "16.0 M€", border: "border-rose-400" },
                ].map((p) => (
                  <div key={p.num} className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full bg-slate-900 border-2 ${p.border} flex items-center justify-center text-[10px] font-bold text-white relative`}
                    >
                      {p.code}
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-slate-700 text-[9px] flex items-center justify-center">
                        {p.num}
                      </span>
                    </div>
                    <span className="mt-1 px-1.5 py-0.5 rounded bg-slate-950/90 text-[9px] font-bold text-white">
                      {p.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bouton CTA */}
            <div className="px-5 mb-2">
              <button className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs tracking-wide shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition">
                Valider mon XV
              </button>
            </div>

            {/* Bottom Tab Bar */}
            <div className="px-6 py-3.5 bg-slate-900/95 border-t border-slate-800 flex justify-between items-center text-[10px] font-semibold">
              <div className="flex flex-col items-center gap-1 text-emerald-400">
                <span className="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center">XV</span>
                <span>Mon XV</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-slate-500">
                <span className="w-5 h-5 flex items-center justify-center">⇄</span>
                <span>Mercato</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-slate-500">
                <span className="w-5 h-5 flex items-center justify-center">⏱</span>
                <span>Live Match</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-slate-500">
                <span className="w-5 h-5 flex items-center justify-center">🏆</span>
                <span>Ligues</span>
              </div>
            </div>
          </div>
          <span className="mt-4 text-xs font-bold tracking-wider text-slate-400 uppercase">
            MON XV (COMPOSITION)
          </span>
        </div>

        {/* =========================================================
             ÉCRAN 3 : MERCATO & SCOUTING
        ========================================================== */}
        <div className="flex flex-col items-center shrink-0">
          <div className="w-[390px] h-[844px] bg-[#0F172A] rounded-[44px] border-[6px] border-slate-800 shadow-2xl flex flex-col justify-between overflow-hidden relative">
            {/* Status Bar */}
            <div className="px-7 pt-4 pb-2 flex justify-between items-center text-xs font-semibold text-white">
              <span>9:41</span>
              <div className="w-24 h-5 bg-black rounded-full" />
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-2.5 bg-white rounded-sm inline-block" />
                <span className="w-4 h-2.5 bg-white rounded-sm inline-block" />
              </div>
            </div>

            {/* Contenu Mercato */}
            <div className="px-5 flex-1 flex flex-col gap-3.5 overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-lg font-bold">‹</span>
                <h2 className="text-sm font-extrabold text-white tracking-wide">MERCATO</h2>
                <div className="text-right">
                  <p className="text-xs font-extrabold text-emerald-400">3.5 M€</p>
                  <p className="text-[9px] text-slate-400">restants</p>
                </div>
              </div>

              <div className="px-3.5 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center gap-2 text-xs text-slate-400">
                <span>🔍</span>
                <span>Rechercher un joueur, club...</span>
              </div>

              <div className="p-1 rounded-xl bg-slate-800/90 grid grid-cols-2 text-xs font-bold">
                <div className="py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-center">Prix direct</div>
                <div className="py-1.5 text-slate-400 text-center">Enchères</div>
              </div>

              <div className="flex gap-1.5 overflow-hidden text-[11px] font-bold">
                <span className="px-3 py-1 rounded-full bg-emerald-500 text-slate-950">Tous</span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300">Avants</span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300">Demis</span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300">3/4</span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300">Piliers</span>
              </div>

              <div className="flex justify-between items-center text-[11px] text-slate-400">
                <span>Prix décroissant • Forme ▾</span>
                <span>142 joueurs</span>
              </div>

              <div className="flex flex-col gap-2.5 overflow-hidden">
                {[
                  {
                    initials: "AD",
                    name: "Antoine Dupont",
                    club: "ST • Demi de mêlée (9)",
                    form: "8.8",
                    price: "18.5 M€",
                    owned: true,
                    badge: "bg-red-950 border-red-500/50 text-red-300",
                  },
                  {
                    initials: "GA",
                    name: "Grégory Alldritt",
                    club: "SR • Troisième ligne (8)",
                    form: "8.4",
                    price: "15.2 M€",
                    owned: false,
                    badge: "bg-sky-950 border-sky-500/50 text-sky-300",
                  },
                  {
                    initials: "DP",
                    name: "Damian Penaud",
                    club: "UBB • Ailier (14)",
                    form: "8.6",
                    price: "16.0 M€",
                    owned: false,
                    badge: "bg-rose-950 border-rose-500/50 text-rose-300",
                  },
                  {
                    initials: "RN",
                    name: "Romain Ntamack",
                    club: "ST • Ouvreur (10)",
                    form: "7.9",
                    price: "14.1 M€",
                    owned: false,
                    badge: "bg-red-950 border-red-500/50 text-red-300",
                  },
                ].map((player) => (
                  <div
                    key={player.name}
                    className="p-3 rounded-2xl bg-slate-800/70 border border-slate-700/80 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl border flex
