"use client";

import React from "react";
import Link from "next/link";
import { useFantasyStore } from "../store/fantasyStore";
import { 
  Shield, 
  TrendingUp, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  Star, 
  Newspaper,
  PlusCircle,
  Play,
  RotateCcw
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { 
    totalPoints, 
    roundPoints, 
    bank, 
    userTeamName, 
    simulationActive, 
    startSimulation, 
    resetSimulation, 
    players, 
    matches,
    leagues
  } = useFantasyStore();

  // Find top players by points in this round or total points
  const topPlayers = [...players]
    .sort((a, b) => b.points - a.points)
    .slice(0, 4);

  // Suggested transfers based on high AI rating not in team
  // Let's filter players not in starting lineup or sub bench
  const suggestedTransfer = players
    .filter(p => p.status === "available" && p.aiRating > 90)
    .slice(0, 2);

  // Mock News section
  const news = [
    {
      id: 1,
      title: "Clásico Nacional se jugará a estadio lleno en Tibás",
      summary: "Saprissa y Alajuelense se juegan el liderato de la Liga Promerica en la fecha 16.",
      time: "Hace 2h",
      tag: "Jornada 16"
    },
    {
      id: 2,
      title: "Informe Médico: Yeltsin Tejeda es baja por dos semanas",
      summary: "El mediocampista del Herediano sufrió un esguince de rodilla en el entrenamiento.",
      time: "Hace 5h",
      tag: "Lesión"
    },
    {
      id: 3,
      title: "San Carlos sube en popularidad tras racha goleadora",
      summary: "Yurguin Román y César Yanis se convierten en los jugadores más comprados de la semana.",
      time: "Hace 1d",
      tag: "Estadísticas"
    }
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* HERO / WELCOME BAR */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-transparent border border-white/5 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.02] -z-10" />
        <div className="space-y-2">
          <span className="text-xs text-primary font-extrabold uppercase tracking-widest bg-primary/10 px-2.5 py-1 rounded-full">
            JORNADA DE LIGA 16 • EN VIVO
          </span>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight">
            Bienvenido de vuelta, <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">{userTeamName}</span>
          </h1>
          <p className="text-sm text-muted max-w-xl">
            Tu equipo está en la posición <strong className="text-white">#824</strong> nacional. ¡Simula los partidos en vivo o ajusta tu alineación!
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {simulationActive ? (
            <button
              onClick={resetSimulation}
              className="px-5 py-3 rounded-xl border border-white/10 hover:border-danger/30 hover:bg-danger/5 hover:text-danger text-sm font-semibold transition-all flex items-center gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Reiniciar
            </button>
          ) : (
            <button
              onClick={startSimulation}
              className="px-6 py-3 rounded-xl bg-primary text-black font-bold text-sm hover:scale-102 hover:shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2 group"
            >
              <Play className="h-4 w-4 fill-black group-hover:scale-110 transition-transform" />
              Simular Jornada
            </button>
          )}
          <Link
            href="/my-team"
            className="px-5 py-3 rounded-xl bg-[#151D2D] hover:bg-[#151D2D]/80 border border-white/5 text-sm font-bold transition-all flex items-center gap-2"
          >
            <Shield className="h-4 w-4 text-secondary" />
            Mi Equipo
          </Link>
        </div>
      </div>

      {/* QUICK STATS WIDGETS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="glass-card p-5 relative overflow-hidden">
          <div className="absolute top-4 right-4 h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <Star className="h-4.5 w-4.5" />
          </div>
          <span className="text-xs text-muted font-medium">Puntos de la Fecha</span>
          <p className="text-3xl font-black mt-2 font-mono text-primary">
            {roundPoints} <span className="text-xs font-normal text-muted">pts</span>
          </p>
          <span className="text-[10px] text-muted block mt-1">Suma en vivo de tu 11 titular</span>
        </div>

        <div className="glass-card p-5 relative overflow-hidden">
          <div className="absolute top-4 right-4 h-8 w-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
            <TrendingUp className="h-4.5 w-4.5" />
          </div>
          <span className="text-xs text-muted font-medium">Puntos Totales</span>
          <p className="text-3xl font-black mt-2 font-mono text-secondary">
            {totalPoints} <span className="text-xs font-normal text-muted">pts</span>
          </p>
          <span className="text-[10px] text-muted block mt-1">Acumulado de la temporada</span>
        </div>

        <div className="glass-card p-5 relative overflow-hidden">
          <div className="absolute top-4 right-4 h-8 w-8 rounded-lg bg-warning/10 flex items-center justify-center text-warning">
            <Shield className="h-4.5 w-4.5" />
          </div>
          <span className="text-xs text-muted font-medium">Banca / Presupuesto</span>
          <p className="text-3xl font-black mt-2 font-mono text-warning">
            {bank}M <span className="text-xs font-normal text-muted">USD</span>
          </p>
          <span className="text-[10px] text-muted block mt-1">Fondos disponibles para fichajes</span>
        </div>

        <div className="glass-card p-5 relative overflow-hidden">
          <div className="absolute top-4 right-4 h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
            🏆
          </div>
          <span className="text-xs text-muted font-medium">Ligas Privadas</span>
          <p className="text-3xl font-black mt-2 font-mono text-white">
            #2 <span className="text-xs font-normal text-muted">de 5</span>
          </p>
          <span className="text-[10px] text-muted block mt-1">Posición en la Liga de Compas</span>
        </div>
      </div>

      {/* DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* LEFT COLUMN: MATCHDAY LIVE & NEWS */}
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          
          {/* MATCHDAY LIVE PREVIEW */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                <h3 className="font-extrabold text-base tracking-tight">Partidos de la Jornada</h3>
              </div>
              <Link href="/partidos" className="text-xs text-primary hover:underline flex items-center gap-1">
                Ver todos <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            
            <div className="space-y-4">
              {matches.map((m) => (
                <div 
                  key={m.id} 
                  className="bg-[#0B1220]/40 border border-white/5 rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-white/10 transition-colors"
                >
                  <div className="flex-1 text-right">
                    <span className="font-bold text-sm block md:inline">{m.homeTeam}</span>
                    <span className="text-xs text-muted block md:hidden">Local</span>
                  </div>

                  <div className="flex flex-col items-center shrink-0 min-w-24 bg-[#151D2D]/60 rounded-xl py-1.5 px-3 border border-white/5">
                    {m.status === "scheduled" ? (
                      <span className="text-xs font-medium text-muted font-mono">{m.dateText.split(" - ")[0]}</span>
                    ) : (
                      <div className="flex flex-col items-center">
                        <span className="text-lg font-black font-mono tracking-wider">
                          {m.homeScore} - {m.awayScore}
                        </span>
                        <span className="text-[10px] text-primary animate-pulse font-mono font-bold">
                          {m.status === "finished" ? "FINAL" : `${m.minute}'`}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 text-left">
                    <span className="font-bold text-sm block md:inline">{m.awayTeam}</span>
                    <span className="text-xs text-muted block md:hidden">Visita</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NEWS CENTER */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Newspaper className="h-5 w-5 text-secondary" />
                <h3 className="font-extrabold text-base tracking-tight">Noticias de la Liga</h3>
              </div>
            </div>

            <div className="space-y-6">
              {news.map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] bg-secondary/15 text-secondary px-2 py-0.5 rounded-full font-extrabold font-mono tracking-wider">
                        {item.tag}
                      </span>
                      <h4 className="font-bold text-sm text-white group-hover:text-primary transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <span className="text-[10px] text-muted shrink-0 font-mono mt-1">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: FANTASY AI PREDICTIONS & SUGGESTIONS */}
        <div className="space-y-6 md:space-y-8">
          
          {/* FANTASY AI PREDICTION WIDGET */}
          <div className="glass-card p-6 bg-gradient-to-b from-[#151D2D] to-[#121A2A] relative overflow-hidden border border-white/5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h3 className="font-extrabold text-base tracking-tight">Recomendaciones de IA</h3>
              </div>
              <Link href="/fantasy-ai" className="text-xs text-primary hover:underline flex items-center gap-1">
                Consultar IA <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-4 relative z-10">
              <div className="p-3 bg-[#0B1220]/60 rounded-xl border border-white/5 text-xs text-muted leading-relaxed">
                🚨 <strong className="text-white">Alerta de Transferencia:</strong> Tejeda es baja confirmada. César Yanis (San Carlos) es el mejor reemplazo con forma de 7.4 y costo de 7.0M.
              </div>

              <div className="space-y-3">
                <span className="text-[10px] text-muted uppercase font-bold tracking-wider font-mono">
                  Sugerencias de Traspasos
                </span>
                
                {suggestedTransfer.map((player) => (
                  <div key={player.id} className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary/30 to-secondary/30 flex items-center justify-center font-bold text-xs">
                        {player.teamLogo}
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-white">{player.name}</h4>
                        <span className="text-[10px] text-muted">{player.position} • {player.team}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold font-mono text-primary">{player.price}M</span>
                      <span className="text-[9px] text-muted block">AI Rating: {player.aiRating}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* IDEAL DREAM TEAM OF THE ROUND */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-base tracking-tight mb-4 flex items-center gap-2">
              <span>⭐</span> Equipo Ideal (Jornada 15)
            </h3>

            <div className="space-y-3.5">
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-primary">DEL</span>
                  <div>
                    <h4 className="font-bold text-xs text-white">Marcel Hernández</h4>
                    <span className="text-[9px] text-muted">C.S. Herediano</span>
                  </div>
                </div>
                <span className="text-xs font-black font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">
                  16 pts
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-primary">MED</span>
                  <div>
                    <h4 className="font-bold text-xs text-white">Mariano Torres</h4>
                    <span className="text-[9px] text-muted">Deportivo Saprissa</span>
                  </div>
                </div>
                <span className="text-xs font-black font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">
                  12 pts
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-primary">DEF</span>
                  <div>
                    <h4 className="font-bold text-xs text-white">Yurguin Román</h4>
                    <span className="text-[9px] text-muted">A.D. San Carlos</span>
                  </div>
                </div>
                <span className="text-xs font-black font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">
                  12 pts
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-primary">POR</span>
                  <div>
                    <h4 className="font-bold text-xs text-white">Esteban Alvarado</h4>
                    <span className="text-[9px] text-muted">Deportivo Saprissa</span>
                  </div>
                </div>
                <span className="text-xs font-black font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">
                  9 pts
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
