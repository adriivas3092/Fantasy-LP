"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFantasyStore } from "../../store/fantasyStore";
import {
  Home,
  Shield,
  Coins,
  Calendar,
  ListOrdered,
  Users,
  Brain,
  User,
  Settings,
  Bell,
  Award,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ShellProps {
  children: React.ReactNode;
}

export default function Shell({ children }: ShellProps) {
  const pathname = usePathname();
  const { userTeamName, totalPoints, userLevel, notifications, roundPoints, simulationActive } = useFantasyStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "Inicio", path: "/", icon: Home },
    { label: "Mi Equipo", path: "/my-team", icon: Shield },
    { label: "Mercado", path: "/mercado", icon: Coins },
    { label: "Partidos", path: "/partidos", icon: Calendar },
    { label: "Clasificaciones", path: "/clasificaciones", icon: ListOrdered },
    { label: "Ligas Privadas", path: "/ligas", icon: Users },
    { label: "Fantasy AI", path: "/fantasy-ai", icon: Brain },
    { label: "Perfil & Logros", path: "/perfil", icon: Award },
    { label: "Configuración", path: "/configuracion", icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#0B1220] text-white flex">
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-72 bg-[#0E1726]/80 backdrop-blur-md border-r border-white/5 p-6 shrink-0 relative z-30">
        {/* LOGO */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-black text-xl shadow-lg shadow-primary/20">
            F
          </div>
          <div>
            <h1 className="font-extrabold text-lg leading-tight tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
              FANTASY LIGA
            </h1>
            <p className="text-xs text-primary font-semibold tracking-widest uppercase">
              Costa Rica
            </p>
          </div>
        </div>

        {/* PROFILE SNAPSHOT */}
        <div className="bg-[#151D2D]/60 border border-white/5 rounded-2xl p-4 mb-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-all"></div>
          <div className="flex items-center gap-3 relative z-10">
            <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 border border-primary/20 flex items-center justify-center text-xl font-bold text-primary">
              🇨🇷
            </div>
            <div className="min-w-0">
              <h2 className="font-bold text-sm truncate">{userTeamName}</h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-mono font-medium">
                  LVL {userLevel}
                </span>
                <span className="text-xs text-muted font-medium">
                  {totalPoints} pts
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="flex-1 space-y-1.5">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? "bg-gradient-to-r from-primary/10 to-transparent text-primary font-bold border-l-2 border-primary"
                    : "text-muted hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-5 w-5 transition-transform duration-200 group-hover:scale-105 ${
                      isActive ? "text-primary" : "text-muted group-hover:text-white"
                    }`}
                  />
                  <span className="text-sm">{item.label}</span>
                </div>
                {isActive && (
                  <ChevronRight className="h-4 w-4 text-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* FOOTER ACCENT */}
        <div className="mt-auto pt-6 border-t border-white/5 text-[10px] text-muted flex items-center justify-between font-mono">
          <span>VERSION 1.0.0</span>
          <span className="text-primary flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
            LIVE
          </span>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* HEADER */}
        <header className="h-16 border-b border-white/5 px-6 flex items-center justify-between bg-[#0B1220]/80 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-4">
            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white hover:text-primary transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            
            {/* Section Title */}
            <div>
              <h2 className="font-bold text-sm text-muted capitalize tracking-wider hidden lg:block">
                Liga Promerica Costa Rica
              </h2>
              {simulationActive && (
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="h-2 w-2 rounded-full bg-primary animate-ping"></span>
                  <span className="text-xs text-primary font-semibold font-mono">
                    PARTIDOS SIMULÁNDOSE (PUNTOS EN VIVO: +{roundPoints} PTS)
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Puntos de Jornada widget */}
            {roundPoints > 0 && (
              <div className="bg-primary/10 border border-primary/20 rounded-full px-3 py-1 text-xs text-primary font-mono font-bold flex items-center gap-1.5">
                <span>Fecha:</span>
                <span>+{roundPoints} pts</span>
              </div>
            )}

            {/* NOTIFICATIONS PANEL BUTTON */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="h-10 w-10 rounded-xl bg-[#151D2D] hover:bg-[#151D2D]/80 border border-white/5 flex items-center justify-center text-white relative transition-colors"
              >
                <Bell className="h-5 w-5" />
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)}></div>
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-80 bg-[#151D2D] border border-white/10 rounded-2xl shadow-2xl p-4 z-50 overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
                        <span className="font-bold text-sm">Notificaciones</span>
                        <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded font-mono font-medium">
                          {notifications.length} Nuevas
                        </span>
                      </div>
                      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                        {notifications.length === 0 ? (
                          <div className="text-center py-6 text-xs text-muted">
                            No tienes notificaciones
                          </div>
                        ) : (
                          notifications.map((n) => (
                            <div
                              key={n.id}
                              className={`p-2.5 rounded-xl text-xs border ${
                                n.type === "success"
                                  ? "bg-primary/5 border-primary/20 text-primary"
                                  : n.type === "warning"
                                  ? "bg-warning/5 border-warning/20 text-warning"
                                  : n.type === "danger"
                                  ? "bg-danger/5 border-danger/20 text-danger"
                                  : "bg-white/5 border-white/5 text-gray-200"
                              }`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <p className="font-medium leading-relaxed">{n.text}</p>
                                <span className="text-[9px] text-muted font-mono shrink-0">{n.time}</span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Avatar Badge */}
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 border border-primary/20 flex items-center justify-center text-lg font-bold">
              ⚽
            </div>
          </div>
        </header>

        {/* CONTENT BODY */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 pb-24 lg:pb-8 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-7xl mx-auto h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0E1726]/90 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-4 z-40 shadow-xl">
        {menuItems.slice(0, 5).map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center justify-center gap-1 w-14 h-full relative transition-colors ${
                isActive ? "text-primary" : "text-muted hover:text-white"
              }`}
            >
              <Icon className="h-5.5 w-5.5" />
              <span className="text-[9px] font-medium tracking-tight truncate max-w-full">
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-primary"></span>
              )}
            </Link>
          );
        })}
        {/* Toggle full mobile menu */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center justify-center gap-1 w-14 h-full text-muted"
        >
          <Menu className="h-5.5 w-5.5" />
          <span className="text-[9px] font-medium">Más</span>
        </button>
      </nav>

      {/* MOBILE FULLSCREEN MENU OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#0B1220] p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-black shadow-lg shadow-primary/20">
                  F
                </div>
                <h1 className="font-extrabold text-sm tracking-widest uppercase">
                  FANTASY PROMERICA
                </h1>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-primary transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-2 overflow-y-auto flex-1 pr-2">
              {menuItems.map((item) => {
                const isActive = pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${
                      isActive ? "bg-primary/10 text-primary font-bold" : "text-muted hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className="h-5.5 w-5.5" />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-auto border-t border-white/5 pt-4 text-center text-xs text-muted">
              Pura Vida F.C. • Costa Rica
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
