"use client";

import React, { useState } from "react";
import { useFantasyStore } from "../../store/fantasyStore";
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Award, 
  Globe, 
  Users, 
  MapPin, 
  Heart,
  ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";

export default function Leaderboards() {
  const { leagues, userTeamName, totalPoints } = useFantasyStore();
  const [activeTab, setActiveTab] = useState<string>("global");

  // Get active league
  const activeLeague = leagues.find(
    (l) => (activeTab === "global" && l.type === "global") || 
           (activeTab === "provincia" && l.type === "provincia") ||
           (activeTab === "private" && l.type === "private")
  ) || leagues[0];

  const tabs = [
    { id: "global", label: "Nacional CR", icon: Globe },
    { id: "provincia", label: "Por Provincias", icon: MapPin },
    { id: "private", label: "Liga de Compas", icon: Users }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* TITLE & HEADER */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Clasificaciones (Leaderboards)
        </h1>
        <p className="text-xs text-muted">
          Mira tu posición actual en Costa Rica y compite contra tus amigos o tu provincia.
        </p>
      </div>

      {/* LEAGUE TABS */}
      <div className="flex gap-2 border-b border-white/5 pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-bold transition-all border-b-2 relative ${
                isActive 
                  ? "border-primary text-primary" 
                  : "border-transparent text-muted hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEADERBOARD TABLE (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card overflow-hidden">
            <div className="p-5 border-b border-white/5 bg-white/1 flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-white">
                {activeLeague.name}
              </h3>
              <span className="text-[10px] text-primary bg-primary/10 px-2.5 py-0.5 rounded font-mono font-bold">
                Jornada 16 activa
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-[10px] text-muted font-extrabold uppercase bg-white/1">
                    <th className="p-4 text-center w-16">Rango</th>
                    <th className="p-4">Manager / Equipo</th>
                    <th className="p-4 text-center">Cambio</th>
                    <th className="p-4 text-right pr-6">Puntos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm font-medium">
                  {activeLeague.rankings.map((r, idx) => {
                    const isUser = r.name.includes("Tú");
                    
                    return (
                      <tr 
                        key={idx} 
                        className={`transition-colors ${
                          isUser ? "bg-primary/5 text-primary" : "hover:bg-white/2"
                        }`}
                      >
                        <td className="p-4 text-center font-bold">
                          <span className={`font-mono inline-flex items-center justify-center h-6 w-6 rounded-full text-xs ${
                            r.rank === 1 ? "bg-warning text-black font-black" :
                            r.rank === 2 ? "bg-slate-300 text-black" :
                            r.rank === 3 ? "bg-amber-600 text-white" :
                            "text-white/60"
                          }`}>
                            {r.rank}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className="text-base">⚽</span>
                            <div>
                              <p className={`font-bold ${isUser ? "text-primary" : "text-white"}`}>
                                {r.name}
                              </p>
                              <p className="text-[10px] text-muted font-medium">Manager Liga CR</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center">
                            {r.change === "up" && <TrendingUp className="h-4 w-4 text-primary" />}
                            {r.change === "down" && <TrendingDown className="h-4 w-4 text-danger" />}
                            {r.change === "flat" && <Minus className="h-4 w-4 text-muted" />}
                          </div>
                        </td>
                        <td className="p-4 text-right pr-6 font-black font-mono">
                          {r.points}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* STATS SUMMARY & BADGES SIDEBAR (1 col) */}
        <div className="space-y-6">
          {/* USER MINI SCORE CARD */}
          <div className="glass-card p-6 bg-gradient-to-b from-[#151D2D] to-[#0E1522] border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4 relative z-10">
              Tu Posición Actual
            </h3>
            
            <div className="space-y-4 relative z-10 text-xs">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-muted">Puntos Globales</span>
                <span className="font-bold text-white font-mono">{totalPoints} pts</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-muted">Rango Nacional</span>
                <span className="font-bold text-primary font-mono">#824</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-muted">Rango Provincial</span>
                <span className="font-bold text-secondary font-mono">#45</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted">Rango Liga Compas</span>
                <span className="font-bold text-warning font-mono">#2</span>
              </div>
            </div>
          </div>

          {/* GAMIFICATION / MEDALAS */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4 flex items-center gap-2">
              <Award className="h-4.5 w-4.5 text-warning" />
              Tus Insignias Activas
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-[#0B1220]/60 p-3 rounded-2xl border border-white/5">
                <span className="text-xl">🏆</span>
                <div>
                  <h4 className="font-bold text-xs text-white">Manager del Mes</h4>
                  <p className="text-[10px] text-muted">Terminaste en el top 5% durante mayo</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#0B1220]/60 p-3 rounded-2xl border border-white/5">
                <span className="text-xl">🔥</span>
                <div>
                  <h4 className="font-bold text-xs text-white">Racha Invicta</h4>
                  <p className="text-[10px] text-muted">3 jornadas consecutivas sumando +75 pts</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#0B1220]/60 p-3 rounded-2xl border border-white/5">
                <span className="text-xl">🧠</span>
                <div>
                  <h4 className="font-bold text-xs text-white">Ojo de Lince</h4>
                  <p className="text-[10px] text-muted">Hiciste 3 transferencias sugeridas por la IA</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
