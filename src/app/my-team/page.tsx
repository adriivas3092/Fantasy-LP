"use client";

import React, { useState } from "react";
import { useFantasyStore } from "../../store/fantasyStore";
import { Player } from "../../data/players";
import { 
  Shield, 
  Award, 
  ChevronDown, 
  UserMinus, 
  Star, 
  AlertCircle, 
  HelpCircle,
  TrendingUp,
  Info,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function MyTeam() {
  const { 
    players, 
    lineup, 
    currentFormation, 
    changeFormation, 
    captainId, 
    viceCaptainId, 
    setCaptain, 
    setViceCaptain, 
    swapPlayers,
    bank,
    roundPoints
  } = useFantasyStore();

  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [showSwapOptions, setShowSwapOptions] = useState(false);

  // Group players by slot
  const getPlayerInSlot = (slot: string): Player | undefined => {
    const id = lineup[slot];
    return players.find((p) => p.id === id);
  };

  const formationsList = ["3-4-3", "3-5-2", "4-3-3", "4-4-2", "5-3-2"] as const;

  // Render starter slots based on current formation
  const renderPitchRow = (type: "POR" | "DEF" | "MED" | "DEL") => {
    const slots = Object.keys(lineup).filter(
      (slot) => slot.startsWith(type) && !slot.startsWith("SUB")
    );

    return (
      <div className="flex justify-around items-center w-full my-4 md:my-6">
        {slots.map((slot) => {
          const player = getPlayerInSlot(slot);
          return (
            <motion.div
              key={slot}
              layoutId={`slot-${slot}`}
              onClick={() => {
                if (player) {
                  setSelectedPlayer(player);
                  setSelectedSlot(slot);
                  setShowSwapOptions(true);
                }
              }}
              className="flex flex-col items-center cursor-pointer group"
            >
              {player ? (
                <div className="relative flex flex-col items-center">
                  {/* Indicators (Captain, doubt, etc.) */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
                    {player.id === captainId && (
                      <span className="bg-warning text-black font-extrabold text-[9px] h-4 w-4 rounded-full flex items-center justify-center shadow-md">
                        C
                      </span>
                    )}
                    {player.id === viceCaptainId && (
                      <span className="bg-white/90 text-black font-extrabold text-[9px] h-4 w-4 rounded-full flex items-center justify-center shadow-md">
                        V
                      </span>
                    )}
                    {player.status === "injured" && (
                      <span className="bg-danger text-white text-[8px] px-1 rounded shadow-md">
                        🚑
                      </span>
                    )}
                    {player.status === "suspended" && (
                      <span className="bg-red-600 text-white text-[8px] px-1 rounded shadow-md">
                        🟥
                      </span>
                    )}
                  </div>

                  {/* Player Shirt SVG Visual */}
                  <div className="relative w-14 h-14 md:w-16 md:h-16 flex items-center justify-center mb-1 transition-transform group-hover:scale-105">
                    {/* SVG representation of standard football shirt with team colors */}
                    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
                      <path
                        d="M30,20 L70,20 L85,40 L70,45 L70,90 L30,90 L30,45 L15,40 Z"
                        fill={player.teamColor}
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="2"
                      />
                      {/* Neck collar cutout */}
                      <path d="M40,20 C40,30 60,30 60,20 Z" fill="#0B1220" />
                      {/* Shirt stripes or details based on team */}
                      {player.team === "Saprissa" && (
                        <circle cx="50" cy="55" r="10" fill="rgba(255,255,255,0.15)" />
                      )}
                      {player.team === "Alajuelense" && (
                        <path d="M45,30 L45,90 M55,30 L55,90" stroke="black" strokeWidth="6" />
                      )}
                      {player.team === "Herediano" && (
                        <path d="M40,20 L60,90" stroke="#DA291C" strokeWidth="8" />
                      )}
                    </svg>
                    <span className="absolute text-[8px] md:text-[10px] font-black text-white/90 drop-shadow bg-black/40 px-1 rounded-sm">
                      {player.teamLogo}
                    </span>
                  </div>

                  {/* Player name card */}
                  <div className="bg-[#151D2D]/95 border border-white/10 rounded px-1.5 py-0.5 text-center min-w-[70px] md:min-w-[85px] shadow-lg">
                    <p className="text-[10px] md:text-xs font-bold truncate text-white">{player.name}</p>
                    <p className="text-[9px] md:text-[10px] font-mono text-primary font-semibold">
                      {player.roundPoints > 0 ? `+${player.roundPoints} pts` : `${player.price}M`}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="w-12 h-12 rounded-full border border-dashed border-white/20 flex items-center justify-center text-muted text-xs bg-white/2">
                  +
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    );
  };

  // Swapping Logic
  const handleSwap = (benchSlot: string) => {
    if (selectedSlot && benchSlot) {
      swapPlayers(selectedSlot, benchSlot);
      setShowSwapOptions(false);
      setSelectedPlayer(null);
      setSelectedSlot(null);
    }
  };

  const getSubSlots = () => {
    return Object.keys(lineup).filter((slot) => slot.startsWith("SUB"));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* TITLE & FORMATION BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Mi Plantilla
          </h1>
          <p className="text-xs text-muted">
            Cambia tácticas, transfiere o rota jugadores en tiempo real. Presupuesto restante: <strong className="text-white">{bank}M</strong>
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#151D2D] p-1.5 rounded-xl border border-white/5 overflow-x-auto">
          <span className="text-xs text-muted font-bold px-3 shrink-0">Alineación:</span>
          {formationsList.map((f) => (
            <button
              key={f}
              onClick={() => changeFormation(f)}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all shrink-0 ${
                currentFormation === f
                  ? "bg-primary text-black"
                  : "text-muted hover:text-white hover:bg-white/5"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FOOTBALL PITCH (2 cols) */}
        <div className="lg:col-span-2 flex flex-col">
          <div className="relative pitch-grass border border-white/10 rounded-3xl p-4 md:p-6 overflow-hidden flex flex-col justify-between aspect-[3/4] md:aspect-[4/3] max-w-2xl mx-auto w-full shadow-2xl">
            {/* Center line circle */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/10"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 md:h-28 md:w-28 rounded-full border border-white/10"></div>
            
            {/* Penalty boxes */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-16 w-36 md:h-24 md:w-48 border-b border-x border-white/10"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-16 w-36 md:h-24 md:w-48 border-t border-x border-white/10"></div>

            {/* PITCH ROWS */}
            <div className="relative z-10 flex-1 flex flex-col justify-around">
              {/* Forwards */}
              {renderPitchRow("DEL")}

              {/* Midfielders */}
              {renderPitchRow("MED")}

              {/* Defenders */}
              {renderPitchRow("DEF")}

              {/* Goalkeeper */}
              {renderPitchRow("POR")}
            </div>
          </div>
        </div>

        {/* SUB BENCH & INTERACTION DETAIL */}
        <div className="space-y-6">
          {/* BANCO DE SUPLENTES */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4">
              Banca de Suplentes
            </h3>

            <div className="grid grid-cols-4 gap-3">
              {getSubSlots().map((slot) => {
                const player = getPlayerInSlot(slot);
                if (!player) return null;

                return (
                  <div
                    key={slot}
                    onClick={() => {
                      setSelectedPlayer(player);
                      setSelectedSlot(slot);
                      setShowSwapOptions(true);
                    }}
                    className="flex flex-col items-center p-2 rounded-xl bg-[#0B1220]/60 border border-white/5 cursor-pointer hover:border-primary/20 transition-all text-center"
                  >
                    <span className="text-[8px] bg-white/15 text-muted px-1.5 py-0.5 rounded font-mono font-bold mb-1.5 uppercase">
                      {slot.replace("SUB_", "")}
                    </span>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border border-white/10 mb-1" style={{ backgroundColor: player.teamColor }}>
                      {player.teamLogo}
                    </div>
                    <p className="text-[10px] font-bold truncate w-full text-white">{player.name}</p>
                    <p className="text-[9px] text-primary font-bold font-mono">{player.price}M</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* PLAYERS INFO & ACTION DRAWER */}
          <AnimatePresence>
            {showSwapOptions && selectedPlayer && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="glass-card p-6 border-primary/20 relative"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-black text-white" style={{ backgroundColor: selectedPlayer.teamColor }}>
                      {selectedPlayer.teamLogo}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{selectedPlayer.fullName}</h4>
                      <p className="text-xs text-muted">
                        {selectedPlayer.position} • {selectedPlayer.team} • {selectedPlayer.price}M
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowSwapOptions(false)} 
                    className="text-xs text-muted hover:text-white"
                  >
                    Cerrar
                  </button>
                </div>

                {/* STATS OVERVIEW */}
                <div className="grid grid-cols-3 gap-2 bg-[#0B1220]/60 p-3 rounded-xl mb-4 text-center">
                  <div>
                    <span className="text-[9px] text-muted block uppercase font-medium">Puntos</span>
                    <span className="text-sm font-bold text-white font-mono">{selectedPlayer.points}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted block uppercase font-medium">Forma</span>
                    <span className="text-sm font-bold text-white font-mono">{selectedPlayer.form}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted block uppercase font-medium">Fichado %</span>
                    <span className="text-sm font-bold text-white font-mono">{selectedPlayer.selectedPct}%</span>
                  </div>
                </div>

                {/* ROLE / ACTION OPTIONS */}
                <div className="space-y-2">
                  {selectedSlot && !selectedSlot.startsWith("SUB") ? (
                    // Starter Actions
                    <>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => {
                            setCaptain(selectedPlayer.id);
                            setShowSwapOptions(false);
                          }}
                          className="py-2.5 rounded-lg bg-warning text-black font-bold text-xs flex items-center justify-center gap-1.5 hover:scale-102 transition-transform"
                        >
                          <Star className="h-3.5 w-3.5 fill-black" />
                          Hacer Capitán
                        </button>
                        <button
                          onClick={() => {
                            setViceCaptain(selectedPlayer.id);
                            setShowSwapOptions(false);
                          }}
                          className="py-2.5 rounded-lg bg-white text-black font-bold text-xs flex items-center justify-center gap-1.5 hover:scale-102 transition-transform"
                        >
                          <Award className="h-3.5 w-3.5" />
                          Hacer Subcap.
                        </button>
                      </div>

                      <div className="border-t border-white/5 my-3 pt-3">
                        <span className="text-[10px] text-muted uppercase font-bold tracking-wider font-mono block mb-2">
                          Sustituir por Banca
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          {getSubSlots().map((subSlot) => {
                            const subPlayer = getPlayerInSlot(subSlot);
                            if (!subPlayer) return null;

                            // Portero only with Portero, or out of constraint
                            const isGK1 = selectedPlayer.position === "POR";
                            const isGK2 = subPlayer.position === "POR";
                            if (isGK1 !== isGK2) return null; // Can't swap GK with outfielder

                            return (
                              <button
                                key={subSlot}
                                onClick={() => handleSwap(subSlot)}
                                className="py-2 px-2.5 rounded-lg bg-white/5 border border-white/10 hover:border-primary text-xs font-medium text-left truncate flex items-center justify-between"
                              >
                                <span className="truncate">{subPlayer.name}</span>
                                <span className="text-[9px] text-muted font-mono">{subPlayer.position}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  ) : (
                    // Sub Bench Actions
                    <div className="space-y-3">
                      <span className="text-[10px] text-muted uppercase font-bold tracking-wider font-mono block">
                        Ingresar a Titular
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(lineup)
                          .filter(([slot]) => !slot.startsWith("SUB"))
                          .map(([slot, pid]) => {
                            const starter = players.find(p => p.id === pid);
                            if (!starter) return null;

                            // Portero restriction
                            const isGK1 = selectedPlayer.position === "POR";
                            const isGK2 = starter.position === "POR";
                            if (isGK1 !== isGK2) return null;

                            return (
                              <button
                                key={slot}
                                onClick={() => handleSwap(slot)}
                                className="py-2 px-2.5 rounded-lg bg-white/5 border border-white/10 hover:border-primary text-xs font-medium text-left truncate flex items-center justify-between"
                              >
                                <span className="truncate">{starter.name}</span>
                                <span className="text-[9px] text-muted font-mono">{slot}</span>
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  )}

                  {/* VIEW DETAILS */}
                  <Link
                    href={`/jugadores/${selectedPlayer.id}`}
                    className="w-full py-2.5 rounded-lg bg-secondary/15 hover:bg-secondary/25 border border-secondary/25 text-secondary text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Ver Ficha Completa del Jugador
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* RULES SUMMARY WIDGET */}
          <div className="glass-card p-6 text-xs space-y-3 text-muted">
            <h4 className="font-extrabold text-white text-sm">💡 Reglas del Fantasy</h4>
            <p>
              • Tu alineación titular debe constar de 1 portero, al menos 3 defensores, al menos 3 mediocampistas y al menos 1 delantero.
            </p>
            <p>
              • El <strong className="text-warning">Capitán (C)</strong> duplica sus puntos de jornada. Si no juega, puntúa el <strong className="text-white">Subcapitán (V)</strong>.
            </p>
            <p>
              • Las sustituciones se pueden realizar en cualquier momento entre jornadas. Las puntuaciones se calculan al final de los 90 minutos de cada partido.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
