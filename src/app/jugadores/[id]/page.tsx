"use client";

import React, { use } from "react";
import { useFantasyStore } from "../../../store/fantasyStore";
import { 
  Shield, 
  Award, 
  Activity, 
  Sparkles, 
  ArrowLeft, 
  Calendar, 
  TrendingUp, 
  Heart,
  AlertTriangle
} from "lucide-react";
import Link from "next/link";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  BarChart,
  Bar
} from "recharts";

export default function PlayerProfile({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const { players } = useFantasyStore();

  const player = players.find((p) => p.id === id);

  if (!player) {
    return (
      <div className="text-center py-20 space-y-4">
        <AlertTriangle className="h-12 w-12 text-warning mx-auto" />
        <h2 className="text-xl font-bold">Jugador no encontrado</h2>
        <p className="text-xs text-muted">El jugador especificado no existe en la base de datos.</p>
        <Link href="/mercado" className="text-xs text-primary underline">
          Volver al Mercado
        </Link>
      </div>
    );
  }

  // Generate data for price history chart
  const priceChartData = player.priceHistory.map((ph) => ({
    name: `Fecha ${ph.round}`,
    precio: ph.price
  }));

  // Generate data for recent matches chart
  const performanceChartData = player.recentPerformance.map((points, idx) => ({
    name: `Fecha ${11 + idx}`,
    puntos: points
  }));

  // Next opponents mock schedule difficulty (1 = easy, 5 = hard)
  const schedule = [
    { opponent: "Santos de Guápiles", location: "L", diff: 1 },
    { opponent: "Santa Ana F.C.", location: "V", diff: 2 },
    { opponent: "Municipal Liberia", location: "L", diff: 3 },
    { opponent: "Alajuelense", location: "V", diff: 5 }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* BACK NAVIGATION */}
      <Link
        href="/mercado"
        className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al Mercado de Fichajes
      </Link>

      {/* HEADER CARD */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/10 via-[#151D2D] to-[#151D2D] border border-white/5 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center font-bold text-white text-2xl shadow-xl shadow-black/30" style={{ backgroundColor: player.teamColor }}>
            {player.teamLogo}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded ${
                player.position === "POR" ? "bg-amber-500/10 text-amber-500" :
                player.position === "DEF" ? "bg-blue-500/10 text-blue-500" :
                player.position === "MED" ? "bg-green-500/10 text-green-500" :
                "bg-red-500/10 text-red-500"
              }`}>
                {player.position}
              </span>
              <span className="text-xs text-muted">{player.team}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white leading-tight">
              {player.fullName}
            </h1>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-primary font-bold font-mono">Costo: {player.price}M</span>
              <span className="text-xs text-muted font-mono">• Forma: {player.form}</span>
              <span className="text-xs text-muted font-mono">• Puntos: {player.points} pts</span>
            </div>
          </div>
        </div>

        {/* STATUS STICKERS */}
        <div className="flex items-center gap-3 relative z-10">
          {player.status === "available" ? (
            <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-2 text-right">
              <span className="text-[10px] text-primary font-extrabold block">DISPONIBLE</span>
              <span className="text-[10px] text-muted font-mono">100% Probabilidad titular</span>
            </div>
          ) : (
            <div className="bg-danger/10 border border-danger/20 rounded-xl px-4 py-2 text-right">
              <span className="text-[10px] text-danger font-extrabold block uppercase">{player.status}</span>
              <span className="text-[10px] text-muted font-mono">{player.injuryDetails}</span>
            </div>
          )}
        </div>
      </div>

      {/* DETAILED STATS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: CHARTS (Price & Performance) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* PERFORMANCE CHART */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4 flex items-center gap-2">
              <Activity className="h-4.5 w-4.5 text-secondary" />
              Puntos por Jornada (Últimos 5 partidos)
            </h3>
            <div className="h-64 w-full font-mono text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" stroke="#8E9BAE" />
                  <YAxis stroke="#8E9BAE" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#151D2D", borderColor: "rgba(255,255,255,0.1)", borderRadius: "8px" }}
                    itemStyle={{ color: "#00D084" }}
                  />
                  <Bar dataKey="puntos" fill="#00A3FF" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* PRICE HISTORY */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4 flex items-center gap-2">
              <TrendingUp className="h-4.5 w-4.5 text-primary" />
              Historial de Precio (Valor en Millones)
            </h3>
            <div className="h-64 w-full font-mono text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={priceChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" stroke="#8E9BAE" />
                  <YAxis stroke="#8E9BAE" domain={["auto", "auto"]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#151D2D", borderColor: "rgba(255,255,255,0.1)", borderRadius: "8px" }}
                    itemStyle={{ color: "#00D084" }}
                  />
                  <Line type="monotone" dataKey="precio" stroke="#00D084" strokeWidth={3} dot={{ fill: "#00D084" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: HEATMAP, METRICS & AI ADV */}
        <div className="space-y-6">
          
          {/* FANTASY AI REPORT */}
          <div className="glass-card p-6 bg-gradient-to-b from-[#151D2D] to-[#111824] border border-primary/10">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-primary mb-4 flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-primary" />
              Análisis Predictivo de AI
            </h3>
            <div className="space-y-4">
              <p className="text-xs text-gray-200 leading-relaxed font-medium">
                "{player.aiRecommendation}"
              </p>
              <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <span className="text-xs text-muted">Pronóstico de Puntos:</span>
                <span className="text-sm font-black text-primary font-mono bg-primary/10 px-2.5 py-0.5 rounded">
                  {player.aiRating}% Eficacia
                </span>
              </div>
            </div>
          </div>

          {/* SIMULATED HEATMAP */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4">
              Mapa de Calor (Zona de Acción)
            </h3>
            {/* Football pitch mockup for heatmap */}
            <div className="relative pitch-grass rounded-2xl h-48 border border-white/10 overflow-hidden flex items-center justify-center">
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/10"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full border border-white/10"></div>
              
              {/* Heat overlay zones based on player position */}
              {player.position === "DEL" && (
                <>
                  <div className="absolute right-4 top-8 w-16 h-16 rounded-full bg-red-500/20 blur-xl"></div>
                  <div className="absolute right-8 top-16 w-20 h-20 rounded-full bg-yellow-500/20 blur-xl"></div>
                </>
              )}
              {player.position === "MED" && (
                <>
                  <div className="absolute left-1/4 top-12 w-24 h-24 rounded-full bg-yellow-500/15 blur-xl"></div>
                  <div className="absolute right-1/4 top-16 w-24 h-24 rounded-full bg-red-500/15 blur-xl"></div>
                </>
              )}
              {player.position === "DEF" && (
                <>
                  <div className="absolute left-6 top-8 w-20 h-20 rounded-full bg-yellow-500/20 blur-xl"></div>
                  <div className="absolute left-12 top-16 w-16 h-16 rounded-full bg-red-500/15 blur-xl"></div>
                </>
              )}
              {player.position === "POR" && (
                <div className="absolute left-2 top-12 w-16 h-16 rounded-full bg-red-500/20 blur-xl"></div>
              )}
              <span className="text-[10px] text-white/40 uppercase tracking-widest font-black absolute bottom-2">
                Simulación SofaScore / FotMob
              </span>
            </div>
          </div>

          {/* ADVANCED STATISTICS TABLE */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4">
              Estadísticas Detalladas
            </h3>
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-muted">Minutos Jugados</span>
                <span className="font-bold text-white font-mono">{player.stats.minutesPlayed}'</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-muted">Goles</span>
                <span className="font-bold text-white font-mono">{player.stats.goals}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-muted">Asistencias</span>
                <span className="font-bold text-white font-mono">{player.stats.assists}</span>
              </div>
              {player.position === "POR" ? (
                <>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-muted">Paradas</span>
                    <span className="font-bold text-white font-mono">{player.stats.saves}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-muted">Penales Parados</span>
                    <span className="font-bold text-white font-mono">{player.stats.penaltySaves}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-muted">Porterías a Cero</span>
                    <span className="font-bold text-white font-mono">{player.stats.cleanSheets}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-muted">Recuperaciones de Balón</span>
                    <span className="font-bold text-white font-mono">{player.stats.recoveries}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-muted">Pases Clave</span>
                <span className="font-bold text-white font-mono">{player.stats.keyPasses}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Tarjetas Amarillas / Rojas</span>
                <span className="font-bold text-white font-mono">{player.stats.yellowCards} / {player.stats.redCards}</span>
              </div>
            </div>
          </div>

          {/* CALENDAR CALCULATION */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4 flex items-center gap-2">
              <Calendar className="h-4.5 w-4.5 text-muted" />
              Dificultad de Calendario Próximo
            </h3>
            <div className="space-y-3">
              {schedule.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-white">{item.opponent}</span>
                    <span className="text-[10px] text-muted ml-1.5">({item.location === "L" ? "Local" : "Visita"})</span>
                  </div>
                  <span className={`h-6 w-6 rounded-full flex items-center justify-center font-bold font-mono text-[10px] ${
                    item.diff <= 2 ? "bg-primary text-black" :
                    item.diff === 3 ? "bg-warning text-black" :
                    "bg-danger text-white"
                  }`}>
                    {item.diff}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
