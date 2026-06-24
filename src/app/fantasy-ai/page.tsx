"use client";

import React, { useState } from "react";
import { useFantasyStore } from "../../store/fantasyStore";
import { 
  Sparkles, 
  Send, 
  HelpCircle, 
  AlertTriangle, 
  Coins, 
  Activity,
  Calendar,
  Scale
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip,
  LineChart,
  Line
} from "recharts";

export default function FantasyAi() {
  const { aiHistory, sendAiMessage, players } = useFantasyStore();
  const [promptText, setPromptText] = useState("");

  const handleSendPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) return;
    sendAiMessage(promptText);
    setPromptText("");
  };

  const quickPrompts = [
    { label: "👑 Recomiéndame un Capitán", query: "¿Quién debe ser mi capitán esta jornada?" },
    { label: "🤝 ¿A quién debo fichar?", query: "¿Qué transferencias me sugieres hacer?" },
    { label: "📅 Análisis de Calendario", query: "¿Qué equipo tiene el calendario más fácil?" }
  ];

  // Injury & Suspension alerts log (filtered from mock players)
  const alertPlayers = players.filter(p => p.status !== "available");

  // Custom Chart Renderer based on response payload
  const renderAiChart = (data: any) => {
    if (!data) return null;

    return (
      <div className="bg-[#0B1220]/60 border border-white/5 rounded-2xl p-4 my-4 h-64 font-mono text-xs relative overflow-hidden">
        <div className="absolute top-2 right-4 text-[9px] uppercase tracking-wider text-primary font-bold">
          {data.title}
        </div>

        {data.chartType === "radar" && (
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart outerRadius="70%" data={data.labels.map((lbl: string, idx: number) => {
              const obj: any = { name: lbl };
              data.datasets.forEach((ds: any) => {
                obj[ds.name] = ds.data[idx];
              });
              return obj;
            })}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="name" stroke="#8E9BAE" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.2)" />
              {data.datasets.map((ds: any, idx: number) => (
                <Radar
                  key={idx}
                  name={ds.name}
                  dataKey={ds.name}
                  stroke={idx === 0 ? "#00D084" : idx === 1 ? "#00A3FF" : "#FFC857"}
                  fill={idx === 0 ? "#00D084" : idx === 1 ? "#00A3FF" : "#FFC857"}
                  fillOpacity={0.15}
                />
              ))}
              <Tooltip contentStyle={{ backgroundColor: "#151D2D", borderColor: "rgba(255,255,255,0.1)" }} />
            </RadarChart>
          </ResponsiveContainer>
        )}

        {data.chartType === "bar" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.categories.map((cat: string, idx: number) => ({
              name: cat,
              value: data.values[idx]
            }))} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#8E9BAE" />
              <YAxis stroke="#8E9BAE" />
              <Tooltip contentStyle={{ backgroundColor: "#151D2D", borderColor: "rgba(255,255,255,0.1)" }} />
              <Bar dataKey="value" fill="#00D084" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {data.chartType === "line" && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.rounds.map((rnd: string, idx: number) => {
              const obj: any = { name: rnd };
              data.teams.forEach((t: any) => {
                obj[t.name] = t.data[idx];
              });
              return obj;
            })} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#8E9BAE" />
              <YAxis stroke="#8E9BAE" />
              <Tooltip contentStyle={{ backgroundColor: "#151D2D", borderColor: "rgba(255,255,255,0.1)" }} />
              {data.teams.map((t: any, idx: number) => (
                <Line
                  key={idx}
                  type="monotone"
                  dataKey={t.name}
                  stroke={idx === 0 ? "#00D084" : idx === 1 ? "#00A3FF" : "#FF5B6E"}
                  strokeWidth={2}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* TITLE & HEADER */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Fantasy AI Assistant
        </h1>
        <p className="text-xs text-muted">
          Pregúntale a nuestra IA para optimizar tu equipo con modelos predictivos avanzados del fútbol nacional.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: ALERTS & ADVISORY PANELS (1 col) */}
        <div className="space-y-6">
          {/* PLAYER MEDICAL & DISCIPLINE REPORT */}
          <div className="glass-card p-5">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4 flex items-center gap-2">
              <AlertTriangle className="h-4.5 w-4.5 text-warning" />
              Reporte Médico & Sanciones
            </h3>

            <div className="space-y-3">
              {alertPlayers.map((player) => (
                <div 
                  key={player.id}
                  className="p-3 bg-[#0B1220]/60 border border-white/5 rounded-2xl flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-[10px]" style={{ backgroundColor: player.teamColor }}>
                      {player.teamLogo}
                    </div>
                    <div>
                      <h4 className="font-bold text-white leading-tight">{player.name}</h4>
                      <p className="text-[10px] text-muted">{player.position} • {player.team}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded font-mono ${
                      player.status === "injured" 
                        ? "bg-danger/10 text-danger" 
                        : "bg-red-600/10 text-red-500"
                    }`}>
                      {player.status === "injured" ? "LESIÓN" : "SANCIÓN"}
                    </span>
                    <span className="text-[8px] text-muted block mt-0.5 max-w-[80px] truncate" title={player.injuryDetails}>
                      {player.injuryDetails}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI CAPTAIN RECOMMENDATION WIDGET */}
          <div className="glass-card p-5 bg-gradient-to-b from-[#151D2D] to-[#0E1522] border border-primary/10">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-primary mb-3">
              Recomendación Rápida
            </h3>
            <p className="text-xs text-gray-200 leading-relaxed font-medium mb-3">
              "El modelo predictivo de Liga Promerica sitúa a **Marcel Hernández** como el delantero con más probabilidad de superar los 10 puntos en la fecha 16. Herediano recibe a un Cartago con baja solvencia defensiva."
            </p>
            <span className="text-[10px] text-muted block font-mono">
              Actualizado hace: 14 min
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE CHAT PORTAL (2 cols) */}
        <div className="lg:col-span-2 flex flex-col h-[520px] glass-card p-6">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-black shadow-lg shadow-primary/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">Consola Fantasy AI</h3>
              <span className="text-[10px] text-primary font-bold">Gemini Pro 3.5 Engine • Liga Promerica</span>
            </div>
          </div>

          {/* CHAT MESSAGES PANEL */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-4 mb-4 text-xs">
            {aiHistory.map((msg) => {
              const isAi = msg.role === "assistant";
              return (
                <div 
                  key={msg.id}
                  className={`flex flex-col max-w-[90%] ${isAi ? "mr-auto items-start" : "ml-auto items-end"}`}
                >
                  <span className="text-[10px] text-muted font-bold mb-1 block px-1">
                    {isAi ? "FANTASY AI" : "TÚ"}
                  </span>

                  <div className={`p-3 rounded-2xl border ${
                    isAi 
                      ? "bg-[#0B1220]/60 border-white/5 text-gray-200 rounded-tl-none whitespace-pre-line" 
                      : "bg-primary/10 border-primary/20 text-white rounded-tr-none"
                  }`}>
                    {msg.text}
                    {isAi && msg.data && renderAiChart(msg.data)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* QUICK PROMPTS CHIPS */}
          <div className="flex gap-2 overflow-x-auto pb-3 shrink-0">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => sendAiMessage(qp.query)}
                className="text-[10px] font-bold px-3 py-2 rounded-xl bg-[#0B1220] border border-white/5 text-white hover:border-primary/30 shrink-0 transition-colors"
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* INPUT FORM */}
          <form onSubmit={handleSendPrompt} className="flex gap-2 border-t border-white/5 pt-3">
            <input
              type="text"
              placeholder="Pregúntale a la IA (ej. ¿a quién compro?, ¿a quién hago capitán?)..."
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              className="flex-1 bg-[#0B1220] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white placeholder-muted focus:outline-none focus:border-primary/50"
            />
            <button
              type="submit"
              className="h-10 w-10 rounded-xl bg-primary hover:bg-primary/80 flex items-center justify-center text-black shrink-0 transition-colors"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
