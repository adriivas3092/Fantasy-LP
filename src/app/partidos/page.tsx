"use client";

import React, { useState } from "react";
import { useFantasyStore } from "../../store/fantasyStore";
import { Match, MatchEvent } from "../../data/matches";
import { 
  Play, 
  RotateCcw, 
  Clock, 
  AlertCircle, 
  Calendar, 
  TrendingUp, 
  Activity,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MatchCenter() {
  const { 
    matches, 
    simulationActive, 
    simulationMinute, 
    startSimulation, 
    stopSimulation, 
    resetSimulation,
    roundPoints,
    lineup,
    players
  } = useFantasyStore();

  const [activeMatchTab, setActiveMatchTab] = useState<string>("m1");

  // Get active match details
  const activeMatch = matches.find((m) => m.id === activeMatchTab);

  // Helper for event icon
  const getEventIcon = (type: MatchEvent["type"]) => {
    switch (type) {
      case "goal": return "⚽";
      case "assist": return "👟";
      case "yellowCard": return "🟨";
      case "redCard": return "🟥";
      case "save": return "🧤";
      case "penaltySave": return "🧤🔥";
      case "ownGoal": return "❌";
      default: return "•";
    }
  };

  // Helper to check if event player is in user's starting lineup
  const isEventPlayerInSquad = (playerId: string) => {
    return Object.values(lineup).slice(0, 11).includes(playerId);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* TITLE & CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Centro de Partidos (Matchday Live)
          </h1>
          <p className="text-xs text-muted">
            Sigue la acción de la Liga Promerica en tiempo real y mira cómo impacta tus puntos.
          </p>
        </div>

        {/* CONTROLS */}
        <div className="flex items-center gap-2 bg-[#151D2D] p-2 rounded-2xl border border-white/5">
          {simulationActive ? (
            <button
              onClick={stopSimulation}
              className="px-4 py-2 bg-warning text-black font-extrabold text-xs rounded-xl hover:scale-102 transition-transform flex items-center gap-1.5"
            >
              <Clock className="h-3.5 w-3.5 animate-spin" />
              Finalizar Jornada
            </button>
          ) : (
            <button
              onClick={startSimulation}
              className="px-4 py-2 bg-primary text-black font-extrabold text-xs rounded-xl hover:scale-102 transition-transform flex items-center gap-1.5"
            >
              <Play className="h-3.5 w-3.5 fill-black" />
              Iniciar Simulación
            </button>
          )}

          <button
            onClick={resetSimulation}
            className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all"
            title="Reiniciar partidos"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* MATCHES SIDEBAR PANEL (1 col) */}
        <div className="space-y-4">
          <div className="glass-card p-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4">
              Juegos de Hoy
            </h3>
            
            <div className="space-y-3">
              {matches.map((m) => {
                const isActive = activeMatchTab === m.id;
                return (
                  <div
                    key={m.id}
                    onClick={() => setActiveMatchTab(m.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-2 ${
                      isActive 
                        ? "bg-gradient-to-r from-primary/10 to-[#151D2D] border-primary/20" 
                        : "bg-[#151D2D]/40 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-center text-[10px] text-muted font-bold font-mono">
                      <span>{m.dateText.split(" - ")[0]}</span>
                      {m.status === "live" && (
                        <span className="text-primary animate-pulse font-extrabold flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping"></span>
                          {m.minute}' EN VIVO
                        </span>
                      )}
                      {m.status === "finished" && <span className="text-muted uppercase">Terminado</span>}
                      {m.status === "scheduled" && <span className="text-muted uppercase">Programado</span>}
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="space-y-0.5">
                        <p className="font-bold text-sm text-white">{m.homeTeam}</p>
                        <p className="font-bold text-sm text-white">{m.awayTeam}</p>
                      </div>
                      
                      {m.status !== "scheduled" && (
                        <div className="bg-[#0B1220] rounded-xl px-3 py-1.5 border border-white/5 font-mono text-base font-black tracking-wider text-right">
                          <p>{m.homeScore}</p>
                          <p>{m.awayScore}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* USER LIVE POINTS ACCUMULATOR */}
          <div className="glass-card p-5 bg-gradient-to-b from-[#151D2D] to-[#0E1522] border border-primary/10 text-center space-y-3">
            <span className="text-xs text-muted uppercase font-bold tracking-wider">Tu puntuación de la fecha</span>
            <p className="text-5xl font-black text-primary font-mono tracking-tight animate-bounce">
              +{roundPoints}
            </p>
            <span className="text-[10px] text-muted block">Puntos acumulados en tiempo real por tus titulares</span>
          </div>
        </div>

        {/* DETAILED MATCH HUB (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {activeMatch ? (
            <div className="glass-card p-6 flex flex-col justify-between h-full min-h-[450px]">
              <div>
                {/* MATCH SCORE HEADER */}
                <div className="flex items-center justify-between border-b border-white/5 pb-6 mb-6">
                  <div className="text-center flex-1">
                    <span className="font-black text-lg md:text-xl text-white block">{activeMatch.homeTeam}</span>
                    <span className="text-xs text-muted">Local</span>
                  </div>

                  <div className="flex flex-col items-center shrink-0 min-w-32 bg-[#0B1220] rounded-2xl py-3 px-5 border border-white/10 shadow-lg">
                    {activeMatch.status === "scheduled" ? (
                      <span className="text-xs text-muted font-bold tracking-wider font-mono">18:00</span>
                    ) : (
                      <>
                        <span className="text-3xl font-black font-mono tracking-widest text-white">
                          {activeMatch.homeScore} - {activeMatch.awayScore}
                        </span>
                        <span className="text-[10px] text-primary font-mono font-bold uppercase mt-1 animate-pulse">
                          {activeMatch.status === "finished" ? "FINALIZADO" : `Minuto ${activeMatch.minute}`}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="text-center flex-1">
                    <span className="font-black text-lg md:text-xl text-white block">{activeMatch.awayTeam}</span>
                    <span className="text-xs text-muted">Visita</span>
                  </div>
                </div>

                {/* TIMELINE FEED */}
                <h4 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4">
                  Incidencias del Partido
                </h4>

                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                  {activeMatch.events.length === 0 ? (
                    <div className="text-center py-10 text-xs text-muted flex flex-col items-center gap-2">
                      <Clock className="h-8 w-8 text-white/15" />
                      <p>
                        {activeMatch.status === "scheduled" 
                          ? "El partido está programado para iniciarse. ¡Presiona Iniciar Simulación!"
                          : "Comenzando partido. Esperando incidencias tácticas..."}
                      </p>
                    </div>
                  ) : (
                    activeMatch.events.map((evt, idx) => {
                      const isSquadPlayer = isEventPlayerInSquad(evt.playerId);
                      return (
                        <div
                          key={idx}
                          className={`p-3 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                            isSquadPlayer
                              ? "bg-primary/10 border-primary/20"
                              : "bg-[#0B1220]/60 border-white/5"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-lg shrink-0">{getEventIcon(evt.type)}</span>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-xs text-white">{evt.player}</span>
                                {isSquadPlayer && (
                                  <span className="text-[8px] bg-primary text-black px-1 rounded font-bold uppercase tracking-wider shrink-0">
                                    Tu Jugador
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-muted">{evt.details || "Acción de juego"}</p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="text-xs font-mono font-bold text-white block">{evt.minute}'</span>
                            {isSquadPlayer && (
                              <span className="text-[9px] text-primary font-bold font-mono">
                                {evt.type === "goal" ? "+6 pts" : evt.type === "assist" ? "+3 pts" : evt.type === "penaltySave" ? "+5 pts" : "+1 pt"}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* LIVE TACTICS COMMENTARY FOOTER */}
              <div className="bg-[#0B1220]/80 border border-white/5 rounded-2xl p-4 mt-6 text-xs text-muted flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold text-white">Comentarios de SofaScore AI:</span>
                  <p>
                    {activeMatch.status === "finished" 
                      ? `El partido ha finalizado. ${activeMatch.homeTeam} y ${activeMatch.awayTeam} completaron sus 90 minutos de juego. Los puntos han sido acreditados a tu saldo global.` 
                      : activeMatch.status === "live" 
                      ? "Juego de alto ritmo. Las sustituciones tácticas se están computando para las bonificaciones de clean sheets y paradas."
                      : "Esperando el silbatazo inicial. Asegúrate de tener asignado a tu capitán (C) antes de que inicie la fecha."}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-8 text-center text-muted flex flex-col items-center justify-center h-full">
              <Calendar className="h-10 w-10 mb-2" />
              <p>Selecciona un partido del panel lateral para ver el minuto a minuto en vivo</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
