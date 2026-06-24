"use client";

import React, { useState } from "react";
import { useFantasyStore } from "../../store/fantasyStore";
import { Player, TEAMS_INFO } from "../../data/players";
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  Plus, 
  Minus, 
  HelpCircle, 
  X,
  Scale,
  Check,
  LayoutGrid,
  List
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function TransferMarket() {
  const { 
    players, 
    lineup, 
    buyPlayer, 
    sellPlayer, 
    bank, 
    transfersLeft 
  } = useFantasyStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPosition, setSelectedPosition] = useState<string>("TODOS");
  const [selectedTeam, setSelectedTeam] = useState<string>("TODOS");
  const [sortBy, setSortBy] = useState<"price" | "points" | "form" | "selectedPct">("points");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  // Comparison State
  const [comparisonList, setComparisonList] = useState<Player[]>([]);
  const [showComparisonPanel, setShowComparisonPanel] = useState(false);

  // Filter & Sort Players
  const filteredPlayers = players
    .filter((p) => {
      const matchesSearch = p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPosition = selectedPosition === "TODOS" || p.position === selectedPosition;
      const matchesTeam = selectedTeam === "TODOS" || p.team === selectedTeam;
      return matchesSearch && matchesPosition && matchesTeam;
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  // Is Player in Squad?
  const isPlayerInSquad = (playerId: string) => {
    return Object.values(lineup).includes(playerId);
  };

  // Toggle comparison player
  const toggleComparison = (player: Player) => {
    setComparisonList((prev) => {
      const exists = prev.find((p) => p.id === player.id);
      if (exists) {
        return prev.filter((p) => p.id !== player.id);
      }
      if (prev.length >= 2) {
        // Swap last one
        return [prev[0], player];
      }
      return [...prev, player];
    });
    setShowComparisonPanel(true);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* TITLE & HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Mercado de Fichajes
          </h1>
          <p className="text-xs text-muted">
            Optimiza tu plantilla. Tienes <strong className="text-white">{transfersLeft} traspasos</strong> disponibles y un saldo de <strong className="text-white">{bank}M</strong>.
          </p>
        </div>

        {/* STATS CHIPS */}
        <div className="flex gap-4 shrink-0">
          <div className="bg-[#151D2D] border border-white/5 rounded-2xl px-4 py-2.5">
            <span className="text-[10px] text-muted block uppercase font-bold tracking-wider">Caja Libre</span>
            <span className="text-lg font-black text-primary font-mono">{bank}M</span>
          </div>
          <div className="bg-[#151D2D] border border-white/5 rounded-2xl px-4 py-2.5">
            <span className="text-[10px] text-muted block uppercase font-bold tracking-wider">Cambios</span>
            <span className="text-lg font-black text-secondary font-mono">{transfersLeft}</span>
          </div>
          {comparisonList.length > 0 && (
            <button
              onClick={() => setShowComparisonPanel(true)}
              className="bg-secondary text-black font-bold rounded-2xl px-4 py-2 text-xs flex items-center gap-2 hover:scale-102 transition-transform"
            >
              <Scale className="h-4 w-4" />
              Comparar ({comparisonList.length})
            </button>
          )}
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="glass-card p-4 flex flex-col md:flex-row gap-4 items-center">
        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          <input
            type="text"
            placeholder="Buscar jugador..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0B1220] border border-white/5 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary/50 text-white placeholder-muted font-medium"
          />
        </div>

        {/* Position Filter */}
        <div className="flex gap-1 overflow-x-auto w-full md:w-auto p-1 bg-[#0B1220] rounded-xl border border-white/5">
          {["TODOS", "POR", "DEF", "MED", "DEL"].map((pos) => (
            <button
              key={pos}
              onClick={() => setSelectedPosition(pos)}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                selectedPosition === pos ? "bg-[#151D2D] text-primary" : "text-muted hover:text-white"
              }`}
            >
              {pos}
            </button>
          ))}
        </div>

        {/* Team Filter */}
        <select
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="bg-[#0B1220] border border-white/5 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-primary/50 cursor-pointer w-full md:w-auto"
        >
          <option value="TODOS">Todos los Equipos</option>
          {Object.entries(TEAMS_INFO).map(([key, value]) => (
            <option key={key} value={key}>
              {value.name}
            </option>
          ))}
        </select>

        {/* Sort select */}
        <div className="flex items-center gap-2 w-full md:w-auto md:ml-auto">
          <ArrowUpDown className="h-4 w-4 text-muted shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#0B1220] border border-white/5 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-primary/50 cursor-pointer w-full"
          >
            <option value="points">Ordenar por Puntos Totales</option>
            <option value="price">Ordenar por Precio</option>
            <option value="form">Ordenar por Forma Reciente</option>
            <option value="selectedPct">Ordenar por % Popularidad</option>
          </select>
        </div>

        {/* View Toggle */}
        <div className="hidden md:flex gap-1 p-1 bg-[#0B1220] rounded-xl border border-white/5 shrink-0">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded-lg transition-all ${viewMode === "grid" ? "bg-[#151D2D] text-primary" : "text-muted"}`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode("table")}
            className={`p-1.5 rounded-lg transition-all ${viewMode === "table" ? "bg-[#151D2D] text-primary" : "text-muted"}`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* COMPARISON PANEL DRAWER */}
      <AnimatePresence>
        {showComparisonPanel && comparisonList.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="glass-card border-secondary/20 p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/5 rounded-full blur-3xl"></div>
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-white/5 relative z-10">
              <h3 className="font-extrabold text-base flex items-center gap-2">
                <Scale className="h-5 w-5 text-secondary" />
                Comparador de Jugadores (Máx. 2)
              </h3>
              <button
                onClick={() => {
                  setComparisonList([]);
                  setShowComparisonPanel(false);
                }}
                className="text-xs text-muted hover:text-white flex items-center gap-1"
              >
                Limpiar todo <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              {comparisonList.map((player) => (
                <div key={player.id} className="bg-[#0B1220]/50 border border-white/5 rounded-2xl p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-xs" style={{ backgroundColor: player.teamColor }}>
                        {player.teamLogo}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-white">{player.fullName}</h4>
                        <span className="text-[10px] text-muted uppercase font-bold">{player.position} • {player.team}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleComparison(player)}
                      className="text-muted hover:text-danger"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between border-b border-white/5 py-1">
                      <span className="text-muted">Precio</span>
                      <span className="font-bold text-white font-mono">{player.price}M</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 py-1">
                      <span className="text-muted">Puntos Totales</span>
                      <span className="font-bold text-white font-mono">{player.points} pts</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 py-1">
                      <span className="text-muted">Forma (Últ. 5)</span>
                      <span className="font-bold text-white font-mono">{player.form}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 py-1">
                      <span className="text-muted">Minutos Jugados</span>
                      <span className="font-bold text-white font-mono">{player.stats.minutesPlayed}'</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 py-1">
                      <span className="text-muted">Goles / Asistencias</span>
                      <span className="font-bold text-white font-mono">{player.stats.goals} / {player.stats.assists}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 py-1">
                      <span className="text-muted">Porterías en Cero</span>
                      <span className="font-bold text-white font-mono">{player.stats.cleanSheets}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 py-1">
                      <span className="text-muted">Pases Clave</span>
                      <span className="font-bold text-white font-mono">{player.stats.keyPasses}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-muted">IA Rating</span>
                      <span className="font-bold text-primary font-mono">{player.aiRating}%</span>
                    </div>
                  </div>
                </div>
              ))}

              {comparisonList.length === 1 && (
                <div className="border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center p-8 text-center text-muted">
                  <Scale className="h-8 w-8 mb-2 opacity-30" />
                  <p className="text-xs">Selecciona otro jugador en la lista para comparar frente a frente</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PLAYERS LIST VIEW */}
      {viewMode === "grid" ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPlayers.map((player) => {
            const inSquad = isPlayerInSquad(player.id);
            const inComparison = comparisonList.some(p => p.id === player.id);

            return (
              <motion.div
                key={player.id}
                layout
                className={`glass-card p-5 flex flex-col justify-between relative overflow-hidden group ${
                  inSquad ? "border-primary/20" : ""
                }`}
              >
                {/* Trend indicators inside card */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 z-10">
                  {player.status === "injured" && (
                    <span className="text-xs cursor-help" title={player.injuryDetails}>🚑</span>
                  )}
                  {player.status === "suspended" && (
                    <span className="text-xs cursor-help" title={player.injuryDetails}>🟥</span>
                  )}
                  
                  {/* Compare button shortcut */}
                  <button
                    onClick={() => toggleComparison(player)}
                    className={`p-1 rounded-lg border transition-colors ${
                      inComparison 
                        ? "bg-secondary border-secondary text-black" 
                        : "bg-white/5 border-white/5 text-muted hover:text-white"
                    }`}
                  >
                    <Scale className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Player header */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs" style={{ backgroundColor: player.teamColor }}>
                      {player.teamLogo}
                    </div>
                    <div>
                      <Link href={`/jugadores/${player.id}`} className="font-extrabold text-sm text-white hover:text-primary transition-colors block">
                        {player.fullName}
                      </Link>
                      <span className="text-[10px] text-muted uppercase font-bold tracking-wider">
                        {player.position} • {player.team}
                      </span>
                    </div>
                  </div>

                  {/* Core metrics */}
                  <div className="grid grid-cols-3 gap-2 bg-[#0B1220]/60 p-2.5 rounded-xl text-center">
                    <div>
                      <span className="text-[8px] text-muted block uppercase font-medium">Pts</span>
                      <span className="text-xs font-bold text-white font-mono">{player.points}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-muted block uppercase font-medium">Forma</span>
                      <span className="text-xs font-bold text-white font-mono">{player.form}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-muted block uppercase font-medium">Costo</span>
                      <span className="text-xs font-bold text-primary font-mono">{player.price}M</span>
                    </div>
                  </div>
                </div>

                {/* Card actions */}
                <div className="mt-5 flex gap-2">
                  <Link
                    href={`/jugadores/${player.id}`}
                    className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-center text-xs font-bold text-white transition-all"
                  >
                    Estadísticas
                  </Link>

                  {inSquad ? (
                    <button
                      onClick={() => sellPlayer(player.id)}
                      className="px-3 py-2 rounded-xl bg-danger/10 hover:bg-danger/20 border border-danger/20 text-danger text-xs font-bold flex items-center justify-center gap-1 transition-all"
                    >
                      <Minus className="h-3.5 w-3.5" />
                      Vender
                    </button>
                  ) : (
                    <button
                      onClick={() => buyPlayer(player.id)}
                      className="px-3 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-xs font-bold flex items-center justify-center gap-1 transition-all"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Fichar
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-xs text-muted font-bold bg-white/2">
                  <th className="p-4">Jugador</th>
                  <th className="p-4">Equipo</th>
                  <th className="p-4">Posición</th>
                  <th className="p-4 text-right">Precio</th>
                  <th className="p-4 text-right">Puntos</th>
                  <th className="p-4 text-right">Forma</th>
                  <th className="p-4 text-right">Popularidad</th>
                  <th className="p-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {filteredPlayers.map((player) => {
                  const inSquad = isPlayerInSquad(player.id);
                  return (
                    <tr key={player.id} className="hover:bg-white/2 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-[10px]" style={{ backgroundColor: player.teamColor }}>
                            {player.teamLogo}
                          </div>
                          <div>
                            <Link href={`/jugadores/${player.id}`} className="font-extrabold hover:text-primary transition-colors text-white block">
                              {player.fullName}
                            </Link>
                            <span className="text-[10px] text-muted">
                              {player.status !== "available" && `⚠️ ${player.injuryDetails || "Duda"}`}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-medium text-muted">{player.team}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded bg-white/5 text-xs font-bold text-white uppercase font-mono">
                          {player.position}
                        </span>
                      </td>
                      <td className="p-4 text-right font-bold text-primary font-mono">{player.price}M</td>
                      <td className="p-4 text-right font-bold font-mono">{player.points}</td>
                      <td className="p-4 text-right font-bold font-mono">{player.form}</td>
                      <td className="p-4 text-right font-bold font-mono text-muted">{player.selectedPct}%</td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => toggleComparison(player)}
                            className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-muted hover:text-white"
                          >
                            <Scale className="h-3.5 w-3.5" />
                          </button>
                          {inSquad ? (
                            <button
                              onClick={() => sellPlayer(player.id)}
                              className="px-3 py-1.5 rounded-lg bg-danger/10 border border-danger/20 text-danger text-xs font-bold"
                            >
                              Vender
                            </button>
                          ) : (
                            <button
                              onClick={() => buyPlayer(player.id)}
                              className="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-bold"
                            >
                              Fichar
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
