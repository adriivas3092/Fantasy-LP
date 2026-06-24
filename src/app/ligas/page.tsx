"use client";

import React, { useState } from "react";
import { useFantasyStore } from "../../store/fantasyStore";
import { 
  Users, 
  MessageSquare, 
  Send, 
  Copy, 
  Check, 
  Plus,
  Compass,
  Trophy,
  History
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PrivateLeagues() {
  const { chatMessages, addChatMessage, addReaction, leagues } = useFantasyStore();
  const [typedMessage, setTypedMessage] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);
  const inviteCode = "SAPRI-LIGA-CR-2026";

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;
    addChatMessage(typedMessage);
    setTypedMessage("");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(inviteCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Find private league standings
  const privateLeague = leagues.find(l => l.type === "private") || leagues[0];

  const emojisList = ["🔥", "😂", "👍", "😮", "👑"];

  return (
    <div className="space-y-6 pb-12">
      {/* TITLE & HEADER */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Ligas Privadas
        </h1>
        <p className="text-xs text-muted">
          Compite cara a cara con tus compas de trabajo, amigos o familiares. Chatea y reacciona en tiempo real.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: STANDINGS & INVITE INFO (1 col) */}
        <div className="space-y-6">
          {/* LEAGUE STANDINGS MINIFIED */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
              <h3 className="font-extrabold text-sm text-white">
                {privateLeague.name}
              </h3>
              <span className="text-[10px] text-secondary font-bold font-mono">Activa</span>
            </div>

            <div className="space-y-3">
              {privateLeague.rankings.map((r, idx) => {
                const isUser = r.name.includes("Tú");
                return (
                  <div 
                    key={idx}
                    className={`flex items-center justify-between p-2 rounded-xl text-xs ${
                      isUser ? "bg-primary/10 border border-primary/20 text-primary" : "bg-white/2 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-muted font-mono">{r.rank}</span>
                      <span className="font-bold text-white truncate max-w-[120px]">{r.name}</span>
                    </div>
                    <span className="font-bold font-mono text-white">{r.points} pts</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* INVITATION CODE */}
          <div className="glass-card p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
            <h3 className="font-extrabold text-sm text-white mb-2">Invitar Amigos</h3>
            <p className="text-[11px] text-muted leading-relaxed mb-4">
              Comparte este código de invitación con tus compas para que se unan a esta liga privada.
            </p>

            <div className="flex items-center gap-2 bg-[#0B1220] p-2 rounded-xl border border-white/5 font-mono text-xs text-white">
              <span className="flex-1 font-bold text-center select-all">{inviteCode}</span>
              <button
                onClick={copyToClipboard}
                className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all shrink-0"
              >
                {copiedCode ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* LEAGUE TROPHIES OR RECENT RECORD */}
          <div className="glass-card p-5 space-y-3">
            <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
              <Trophy className="h-4 w-4 text-warning" />
              Historial de Copas
            </h3>
            <div className="text-xs space-y-2 text-muted">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>🏆 Apertura 2025</span>
                <span className="font-bold text-white">Tibás Rules</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>🥈 Clausura 2025</span>
                <span className="font-bold text-white">Pura Vida F.C.</span>
              </div>
              <div className="flex justify-between">
                <span>🥉 Apertura 2024</span>
                <span className="font-bold text-white">Chepe Centro United</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE CHAT MOCK (2 cols) */}
        <div className="lg:col-span-2 flex flex-col h-[520px] glass-card p-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              <div>
                <h3 className="font-extrabold text-sm text-white">Chat del Vestuario</h3>
                <span className="text-[10px] text-muted">3 rivales conectados</span>
              </div>
            </div>
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
          </div>

          {/* MESSAGES VIEWPORT */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-4 mb-4 text-xs">
            {chatMessages.map((msg) => {
              const isUser = msg.sender.includes("Tú");
              return (
                <div 
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${isUser ? "ml-auto items-end" : "mr-auto items-start"}`}
                >
                  <span className="text-[10px] text-muted font-bold mb-1 block px-1">
                    {msg.sender}
                  </span>

                  <div className={`p-3 rounded-2xl border ${
                    isUser 
                      ? "bg-primary/10 border-primary/20 text-white rounded-tr-none" 
                      : "bg-[#0B1220]/60 border-white/5 text-gray-200 rounded-tl-none"
                  }`}>
                    <p className="leading-relaxed">{msg.text}</p>
                    
                    {/* Reactions wrapper */}
                    {msg.reactions.length > 0 && (
                      <div className="flex gap-1 mt-1.5 flex-wrap">
                        {msg.reactions.map((emoji, idx) => (
                          <span 
                            key={idx} 
                            onClick={() => addReaction(msg.id, emoji)}
                            className="px-1.5 py-0.5 rounded-full bg-white/5 border border-white/5 text-[9px] cursor-pointer hover:bg-white/10"
                          >
                            {emoji}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Quick react bar on hover */}
                  <div className="flex items-center gap-1.5 mt-1 opacity-45 hover:opacity-100 transition-opacity">
                    <span className="text-[9px] text-muted font-mono">{msg.time}</span>
                    <span className="text-muted">•</span>
                    {emojisList.slice(0, 3).map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => addReaction(msg.id, emoji)}
                        className="hover:scale-120 transition-transform text-[10px]"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* INPUT FORM */}
          <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-white/5 pt-4">
            <input
              type="text"
              placeholder="Escribe un mensaje de rivalidad..."
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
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
