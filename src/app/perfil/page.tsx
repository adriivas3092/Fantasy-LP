"use client";

import React from "react";
import { useFantasyStore } from "../../store/fantasyStore";
import { 
  Award, 
  Trophy, 
  Zap, 
  Activity, 
  Calendar, 
  Heart,
  TrendingUp,
  ShieldAlert
} from "lucide-react";
import { motion } from "framer-motion";

export default function UserProfile() {
  const { 
    userTeamName, 
    userProvincia, 
    totalPoints, 
    userLevel, 
    userXp, 
    achievements,
    lineup
  } = useFantasyStore();

  const xpProgressPct = Math.min(100, Math.max(0, (userXp / 1000) * 100));

  // Trophies checklist
  const trophies = [
    { title: "Campeón de Verano", year: "2025", icon: "🏆", color: "from-amber-400 to-yellow-600" },
    { title: "Copa de Compas", year: "2024", icon: "🛡️", color: "from-blue-400 to-indigo-600" },
    { title: "Líder de Provincia", year: "2025", icon: "🥇", color: "from-emerald-400 to-teal-600" }
  ];

  // User details statistics mock
  const userStats = [
    { label: "Puntos Históricos", value: `${totalPoints + 15200} pts`, desc: "Todas las temporadas" },
    { label: "Temporadas Jugadas", value: "3", desc: "Desde Apertura 2023" },
    { label: "Promedio de Jornada", value: "72.4 pts", desc: "Top 8% nacional" },
    { label: "Traspasos Realizados", value: "14", desc: "Esta temporada" }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* TITLE & HEADER */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Perfil & Logros
        </h1>
        <p className="text-xs text-muted">
          Revisa tus logros, sube de nivel y presume tu vitrina de trofeos de Costa Rica.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: MANAGER LEVEL & XP (1 col) */}
        <div className="space-y-6">
          {/* LEVEL PANEL */}
          <div className="glass-card p-6 bg-gradient-to-b from-[#151D2D] to-[#0D1522] border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            
            <div className="flex items-center gap-4 relative z-10 mb-6">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-black text-black text-2xl shadow-xl shadow-primary/20 shrink-0">
                {userLevel}
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">{userTeamName}</h3>
                <span className="text-[10px] text-primary uppercase font-bold tracking-wider font-mono">
                  Manager Promerica • Nivel {userLevel}
                </span>
              </div>
            </div>

            <div className="space-y-2 relative z-10">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-muted">Progreso de Nivel (XP)</span>
                <span className="font-bold text-white">{userXp} / 1000 XP</span>
              </div>
              <div className="w-full h-2.5 bg-[#0B1220] rounded-full overflow-hidden border border-white/5 p-[1px]">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500"
                  style={{ width: `${xpProgressPct}%` }}
                ></div>
              </div>
              <span className="text-[10px] text-muted block text-right">
                Gana XP completando misiones y simulando partidos
              </span>
            </div>
          </div>

          {/* TROPHY CASE */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4 flex items-center gap-2">
              <Trophy className="h-4.5 w-4.5 text-warning" />
              Vitrina de Trofeos
            </h3>

            <div className="grid grid-cols-3 gap-3 text-center">
              {trophies.map((t, idx) => (
                <div 
                  key={idx}
                  className="p-3 bg-[#0B1220]/60 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-1.5"
                >
                  <span className="text-2xl">{t.icon}</span>
                  <div>
                    <p className="text-[9px] font-bold text-white truncate max-w-full leading-tight">{t.title}</p>
                    <span className="text-[8px] text-muted font-mono">{t.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: STATS & ACHIEVEMENTS LIST (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* PERSONAL STATISTICS */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4">
              Estadísticas Personales
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {userStats.map((stat, idx) => (
                <div key={idx} className="bg-[#0B1220]/60 border border-white/5 rounded-2xl p-4">
                  <span className="text-[9px] text-muted block uppercase font-bold tracking-wider mb-1">
                    {stat.label}
                  </span>
                  <span className="text-lg font-black text-white font-mono block">
                    {stat.value}
                  </span>
                  <span className="text-[9px] text-muted font-medium block mt-0.5">
                    {stat.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ACHIEVEMENTS LIST */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4 flex items-center gap-2">
              <Award className="h-4.5 w-4.5 text-primary" />
              Logros y Misiones
            </h3>

            <div className="space-y-4">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                    ach.unlocked 
                      ? "bg-primary/5 border-primary/20 text-white" 
                      : "bg-[#0B1220]/60 border-white/5 text-muted"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl shrink-0">{ach.icon}</span>
                    <div>
                      <h4 className={`font-bold text-xs ${ach.unlocked ? "text-white" : "text-muted"}`}>
                        {ach.title}
                      </h4>
                      <p className="text-[10px] text-muted mt-0.5">{ach.description}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full ${
                      ach.unlocked 
                        ? "bg-primary/10 text-primary" 
                        : "bg-white/5 text-muted"
                    }`}>
                      +{ach.xp} XP
                    </span>
                    <span className="text-[9px] text-muted block mt-1">
                      {ach.unlocked ? "Completado" : "Pendiente"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
