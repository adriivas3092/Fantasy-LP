"use client";

import React, { useState } from "react";
import { useFantasyStore } from "../../store/fantasyStore";
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Languages, 
  Save, 
  Check, 
  Eye
} from "lucide-react";
import { motion } from "framer-motion";

export default function ConfigPage() {
  const { userTeamName, userProvincia, setTeamName, addNotification } = useFantasyStore();
  
  const [teamNameInput, setTeamNameInput] = useState(userTeamName);
  const [provinciaSelect, setProvinciaSelect] = useState(userProvincia);
  const [isSaved, setIsSaved] = useState(false);

  // Mock settings toggles
  const [notifSound, setNotifSound] = useState(true);
  const [notifEmail, setNotifEmail] = useState(false);
  const [notifLivePoints, setNotifLivePoints] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamNameInput.trim()) return;
    setTeamName(teamNameInput, provinciaSelect);
    setIsSaved(true);
    addNotification("Configuración de perfil actualizada exitosamente.", "success");
    setTimeout(() => setIsSaved(false), 2000);
  };

  const provincias = [
    "San José",
    "Alajuela",
    "Cartago",
    "Heredia",
    "Guanacaste",
    "Puntarenas",
    "Limón"
  ];

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* TITLE & HEADER */}
      <div>
        <h1 className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Configuración
        </h1>
        <p className="text-xs text-muted">
          Edita el nombre de tu equipo, activa notificaciones y gestiona la seguridad de tu cuenta.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* SETTINGS MENU TABS SIDEBAR */}
        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-bold text-xs text-left">
            <User className="h-4.5 w-4.5" />
            Perfil de Escuadra
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted hover:text-white text-xs text-left transition-all">
            <Bell className="h-4.5 w-4.5" />
            Notificaciones
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted hover:text-white text-xs text-left transition-all">
            <Shield className="h-4.5 w-4.5" />
            Privacidad & Cuenta
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-muted hover:text-white text-xs text-left transition-all">
            <Languages className="h-4.5 w-4.5" />
            Idioma & Tema
          </button>
        </div>

        {/* SETTINGS CONTAINER DETAIL */}
        <div className="md:col-span-2 space-y-6">
          
          {/* PROFILE FORM */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-6">
              Datos de tu Equipo
            </h3>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-muted font-bold">Nombre del Equipo</label>
                <input
                  type="text"
                  value={teamNameInput}
                  onChange={(e) => setTeamNameInput(e.target.value)}
                  className="w-full bg-[#0B1220] border border-white/5 rounded-xl px-4 py-3 text-white placeholder-muted focus:outline-none focus:border-primary/50 text-sm font-semibold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-muted font-bold">Provincia de Origen</label>
                <select
                  value={provinciaSelect}
                  onChange={(e) => setProvinciaSelect(e.target.value)}
                  className="w-full bg-[#0B1220] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 text-sm font-semibold cursor-pointer"
                >
                  {provincias.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 border-t border-white/5 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-primary text-black font-bold text-xs flex items-center gap-1.5 hover:scale-102 transition-transform shadow-lg shadow-primary/10"
                >
                  {isSaved ? (
                    <>
                      <Check className="h-4 w-4" />
                      Guardado
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      Guardar Cambios
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* NOTIFICATION SETTINGS */}
          <div className="glass-card p-6">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-4">
              Preferencias de Alertas
            </h3>

            <div className="space-y-4 text-xs font-semibold text-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white">Alertas de Goles y Puntos en vivo</h4>
                  <p className="text-[10px] text-muted font-medium mt-0.5">Recibir sonido y notificaciones flotantes durante la simulación</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifLivePoints}
                  onChange={(e) => setNotifLivePoints(e.target.checked)}
                  className="accent-primary h-4 w-4 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div>
                  <h4 className="text-white">Notificaciones de Sonidos</h4>
                  <p className="text-[10px] text-muted font-medium mt-0.5">Efectos de confeti y sonidos tácticos de la consola</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifSound}
                  onChange={(e) => setNotifSound(e.target.checked)}
                  className="accent-primary h-4 w-4 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div>
                  <h4 className="text-white">Boletín Semanal por Correo</h4>
                  <p className="text-[10px] text-muted font-medium mt-0.5">Recibe sugerencias del Asistente AI e informes médicos antes de cada jornada</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifEmail}
                  onChange={(e) => setNotifEmail(e.target.checked)}
                  className="accent-primary h-4 w-4 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* PRIVACY SECTION */}
          <div className="glass-card p-6 text-xs space-y-3">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-muted mb-2">
              Seguridad del Sistema
            </h3>
            <p className="text-muted leading-relaxed">
              Tus credenciales y datos tácticos de **Fantasy Liga Promerica** están encriptados y sincronizados con los servidores seguros de Supabase Auth y PostgreSQL. Ningún rival de tus ligas privadas puede ver tus transacciones planificadas antes del cierre de jornada.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
