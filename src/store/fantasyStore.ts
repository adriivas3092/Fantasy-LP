import { create } from "zustand";
import { Player, mockPlayers, TEAMS_INFO } from "../data/players";
import { Match, mockMatches, SIMULATION_TIMELINE_EVENTS, MatchEvent } from "../data/matches";
import { createClient, isSupabaseConfigured } from "../utils/supabase/client";

const supabase = createClient();

const syncToSupabase = async (state: any) => {
  if (typeof window === "undefined" || !isSupabaseConfigured()) return;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const userId = session?.user?.id;
    if (!userId) return;

    // Sync profiles
    await supabase.from("profiles").upsert({
      id: userId,
      team_name: state.userTeamName,
      provincia: state.userProvincia,
      total_points: state.totalPoints,
      bank: state.bank,
      transfers_left: state.transfersLeft,
      level: state.userLevel,
      xp: state.userXp
    });

    // Sync lineups
    await supabase.from("user_lineups").upsert({
      user_id: userId,
      formation: state.currentFormation,
      captain_id: state.captainId || null,
      vice_captain_id: state.viceCaptainId || null,
      por_1: state.lineup.POR_1 || null,
      def_1: state.lineup.DEF_1 || null,
      def_2: state.lineup.DEF_2 || null,
      def_3: state.lineup.DEF_3 || null,
      def_4: state.lineup.DEF_4 || null,
      med_1: state.lineup.MED_1 || null,
      med_2: state.lineup.MED_2 || null,
      med_3: state.lineup.MED_3 || null,
      med_4: state.lineup.MED_4 || null,
      del_1: state.lineup.DEL_1 || null,
      del_2: state.lineup.DEL_2 || null,
      sub_por: state.lineup.SUB_POR || null,
      sub_def: state.lineup.SUB_DEF || null,
      sub_med: state.lineup.SUB_MED || null,
      sub_del: state.lineup.SUB_DEL || null
    });
  } catch (err) {
    console.error("Failed to sync with Supabase:", err);
  }
};

// Sound effects or confetti on key moments
let confettiFn: any = null;
if (typeof window !== "undefined") {
  import("canvas-confetti").then((module) => {
    confettiFn = module.default;
  });
}

export interface ChatMessage {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  time: string;
  reactions: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  xp: number;
  unlocked: boolean;
  icon: string;
}

export interface NotificationItem {
  id: string;
  text: string;
  time: string;
  type: "info" | "success" | "warning" | "danger";
}

interface FantasyState {
  players: Player[];
  matches: Match[];
  budget: number;
  bank: number;
  transfersLeft: number;
  currentFormation: "3-4-3" | "3-5-2" | "4-3-3" | "4-4-2" | "5-3-2";
  lineup: Record<string, string>; // Maps "POR_1", "DEF_1", etc. to Player ID
  captainId: string | null;
  viceCaptainId: string | null;
  userTeamName: string;
  userProvincia: string;
  totalPoints: number;
  roundPoints: number;
  simulationActive: boolean;
  simulationMinute: number;
  notifications: NotificationItem[];
  aiHistory: { id: string; role: "user" | "assistant"; text: string; data?: any }[];
  leagues: {
    id: string;
    name: string;
    type: "global" | "provincia" | "private";
    rankings: { name: string; points: number; change: "up" | "down" | "flat"; rank: number }[];
  }[];
  chatMessages: ChatMessage[];
  achievements: Achievement[];
  userLevel: number;
  userXp: number;

  // Actions
  changeFormation: (formation: "3-4-3" | "3-5-2" | "4-3-3" | "4-4-2" | "5-3-2") => void;
  buyPlayer: (playerId: string) => boolean;
  sellPlayer: (playerId: string) => boolean;
  setCaptain: (playerId: string) => void;
  setViceCaptain: (playerId: string) => void;
  swapPlayers: (starterSlot: string, benchSlot: string) => void;
  startSimulation: () => void;
  stopSimulation: () => void;
  resetSimulation: () => void;
  addNotification: (text: string, type: NotificationItem["type"]) => void;
  sendAiMessage: (text: string) => void;
  addChatMessage: (text: string) => void;
  addReaction: (msgId: string, emoji: string) => void;
  unlockAchievement: (id: string) => void;
  gainXp: (amount: number) => void;
  setTeamName: (name: string, provincia: string) => void;
}

const DEFAULT_LINEUP: Record<string, string> = {
  POR_1: "p1",   // E. Alvarado
  DEF_1: "p5",   // K. Waston
  DEF_2: "p8",   // Y. Román
  DEF_3: "p10",  // Y. Molina
  DEF_4: "p9",   // J. L. Quirós
  MED_1: "p11",  // M. Torres
  MED_2: "p16",  // J. Brenes
  MED_3: "p14",  // A. Guevara
  MED_4: "p13",  // A. Suárez (Wait, let's swap around to match 4-4-2)
  DEL_1: "p21",  // M. Ureña
  DEL_2: "p22",  // A. Rojas
  SUB_POR: "p4", // K. Briceño
  SUB_DEF: "p7", // H. Quirós
  SUB_MED: "p12", // C. Borges
  SUB_DEL: "p19"  // J. Moya
};

export const useFantasyStore = create<FantasyState>((set, get) => {
  let simInterval: any = null;

  return {
    players: mockPlayers,
    matches: mockMatches,
    budget: 100.0,
    bank: 8.5, // 100M - sum(squad players price)
    transfersLeft: 2,
    currentFormation: "4-4-2",
    lineup: DEFAULT_LINEUP,
    captainId: "p18", // Marcel Hernandez (default cap)
    viceCaptainId: "p11", // Mariano Torres
    userTeamName: "Pura Vida F.C.",
    userProvincia: "San José",
    totalPoints: 852,
    roundPoints: 0,
    simulationActive: false,
    simulationMinute: 0,
    notifications: [
      { id: "n1", text: "¡Bienvenido a Fantasy Liga Promerica! Tu equipo está listo para la fecha.", time: "Hace 5m", type: "success" },
      { id: "n2", text: "Mariano Torres ha sido seleccionado por el 42.6% de los directores técnicos.", time: "Hace 10m", type: "info" }
    ],
    aiHistory: [
      {
        id: "ai1",
        role: "assistant",
        text: "¡Hola! Soy tu asistente **Fantasy AI**. Estoy aquí para ayudarte a tomar las mejores decisiones para tu equipo de la Liga Promerica. Puedo recomendarte transferencias, predecir puntos para la jornada, sugerir capitanes o analizar el calendario de dificultades. ¿En qué puedo ayudarte hoy?"
      }
    ],
    leagues: [
      {
        id: "l1",
        name: "Clasificación Nacional Costa Rica",
        type: "global",
        rankings: [
          { name: "Saprissa Rey", points: 942, change: "up", rank: 1 },
          { name: "ManudoDeCorazon", points: 921, change: "flat", rank: 2 },
          { name: "Florenses_1921", points: 910, change: "down", rank: 3 },
          { name: "Pura Vida F.C. (Tú)", points: 852, change: "up", rank: 824 },
          { name: "BrumosoSufrido", points: 792, change: "down", rank: 1405 }
        ]
      },
      {
        id: "l2",
        name: "Liga Provincial - San José",
        type: "provincia",
        rankings: [
          { name: "Escazú F.C.", points: 902, change: "up", rank: 1 },
          { name: "Pura Vida F.C. (Tú)", points: 852, change: "flat", rank: 45 },
          { name: "Moravia F.C.", points: 810, change: "down", rank: 120 }
        ]
      },
      {
        id: "l3",
        name: "Liga de compas 🇨🇷",
        type: "private",
        rankings: [
          { name: "Chepe Centro United", points: 890, change: "up", rank: 1 },
          { name: "Pura Vida F.C. (Tú)", points: 852, change: "flat", rank: 2 },
          { name: "Tibás Rules", points: 845, change: "up", rank: 3 },
          { name: "Muñecos Cartago", points: 720, change: "down", rank: 4 }
        ]
      }
    ],
    chatMessages: [
      { id: "c1", sender: "Chepe Centro United", avatar: "🇨🇷", text: "¡Esta jornada los goleo a todos! Marcel va a meter Hat-trick contra Cartago.", time: "10:15 AM", reactions: ["🔥", "😮"] },
      { id: "c2", sender: "Tibás Rules", avatar: "🦁", text: "Usted no cuenta con que Mariano Torres anda encendido y va a dar 3 asistencias en el Clásico.", time: "10:18 AM", reactions: ["😂"] },
      { id: "c3", sender: "Muñecos Cartago", avatar: "🏰", text: "Yo sólo pido que Briceño deje el marco en cero. Ocupo esos 4 puntos desesperadamente.", time: "10:22 AM", reactions: ["👍"] }
    ],
    achievements: [
      { id: "a1", title: "Primer Fichaje", description: "Completa tu primer traspaso en el mercado", xp: 100, unlocked: false, icon: "🤝" },
      { id: "a2", title: "Cerebro Táctico", description: "Cambia de formación por primera vez", xp: 50, unlocked: true, icon: "📐" },
      { id: "a3", title: "Ojo Clínico", description: "Consigue un jugador que anote más de 12 puntos en una jornada", xp: 250, unlocked: false, icon: "🎯" },
      { id: "a4", title: "Fanático Fiel", description: "Ten al menos 3 jugadores de tu equipo favorito de la vida real", xp: 150, unlocked: true, icon: "💖" }
    ],
    userLevel: 3,
    userXp: 450,

    setTeamName: (name, provincia) => {
      set({ userTeamName: name, userProvincia: provincia });
      syncToSupabase(get());
    },

    changeFormation: (newFormation) => {
      set((state) => {
        // Simple heuristic helper to rearrange lineup positions based on formation
        // Formations: 3-4-3, 3-5-2, 4-3-3, 4-4-2, 5-3-2
        const currentLineup = { ...state.lineup };
        const allIds = Object.values(currentLineup);
        const uniqueIds = Array.from(new Set(allIds));
        
        // Let's resolve players by position
        const getPlayerPos = (id: string) => state.players.find(p => p.id === id)?.position || "MED";
        
        const goalkeepers = uniqueIds.filter(id => getPlayerPos(id) === "POR");
        const defenders = uniqueIds.filter(id => getPlayerPos(id) === "DEF");
        const midfielders = uniqueIds.filter(id => getPlayerPos(id) === "MED");
        const forwards = uniqueIds.filter(id => getPlayerPos(id) === "DEL");

        // Required counts for starters
        let reqDef = 4;
        let reqMed = 4;
        let reqDel = 2;

        if (newFormation === "3-4-3") { reqDef = 3; reqMed = 4; reqDel = 3; }
        else if (newFormation === "3-5-2") { reqDef = 3; reqMed = 5; reqDel = 2; }
        else if (newFormation === "4-3-3") { reqDef = 4; reqMed = 3; reqDel = 3; }
        else if (newFormation === "5-3-2") { reqDef = 5; reqMed = 3; reqDel = 2; }

        const starterPor = goalkeepers[0] || "p1";
        const benchPor = goalkeepers[1] || "p4";

        const starterDefs = defenders.slice(0, reqDef);
        const benchDefs = defenders.slice(reqDef);

        const starterMeds = midfielders.slice(0, reqMed);
        const benchMeds = midfielders.slice(reqMed);

        const starterDels = forwards.slice(0, reqDel);
        const benchDels = forwards.slice(reqDel);

        // Compile leftover starters into sub pools
        const subDefs = [...benchDefs];
        const subMeds = [...benchMeds];
        const subDels = [...benchDels];

        const newLineup: Record<string, string> = {};
        newLineup["POR_1"] = starterPor;
        
        for (let i = 0; i < reqDef; i++) newLineup[`DEF_${i + 1}`] = starterDefs[i] || "";
        for (let i = 0; i < reqMed; i++) newLineup[`MED_${i + 1}`] = starterMeds[i] || "";
        for (let i = 0; i < reqDel; i++) newLineup[`DEL_${i + 1}`] = starterDels[i] || "";

        // Fill blanks if we don't have enough players
        // Just pull from other categories if absolutely necessary
        
        // Bench mapping
        newLineup["SUB_POR"] = benchPor;
        newLineup["SUB_DEF"] = subDefs[0] || "";
        newLineup["SUB_MED"] = subMeds[0] || "";
        newLineup["SUB_DEL"] = subDels[0] || "";

        return {
          currentFormation: newFormation,
          lineup: newLineup as any
        };
      });
      get().addNotification(`Formación cambiada a ${newFormation} exitosamente.`, "info");
      get().gainXp(20);
      syncToSupabase(get());
    },

    buyPlayer: (playerId) => {
      const state = get();
      const player = state.players.find(p => p.id === playerId);
      if (!player) return false;

      // Check if already in squad
      if (Object.values(state.lineup).includes(playerId)) {
        state.addNotification(`${player.name} ya está en tu equipo.`, "warning");
        return false;
      }

      // Check cost
      if (player.price > state.bank) {
        state.addNotification(`Presupuesto insuficiente para comprar a ${player.name}.`, "danger");
        return false;
      }

      // Check if we have slot in squad
      // In a real draft, squad composition limits are 2 POR, 5 DEF, 5 MED, 3 DEL.
      const squadPlayers = Object.values(state.lineup).map(id => state.players.find(p => p.id === id)).filter(Boolean) as Player[];
      const posCount = squadPlayers.filter(p => p.position === player.position).length;

      const maxLimit = player.position === "POR" ? 2 : player.position === "DEF" ? 5 : player.position === "MED" ? 5 : 3;
      if (posCount >= maxLimit) {
        state.addNotification(`Límite de posición alcanzado para ${player.position} (${maxLimit}). Vende un jugador primero.`, "warning");
        return false;
      }

      // Find available slot
      const newLineup = { ...state.lineup };
      let assignedSlot = "";

      if (player.position === "POR") {
        if (!newLineup["POR_1"]) assignedSlot = "POR_1";
        else assignedSlot = "SUB_POR";
      } else {
        // Find if starter has slot or place on sub bench
        const posPrefix = player.position;
        let found = false;
        
        // Count how many starters are in this position based on formation
        let activeStarters = 4;
        if (posPrefix === "DEF") {
          if (state.currentFormation.startsWith("3")) activeStarters = 3;
          if (state.currentFormation.startsWith("5")) activeStarters = 5;
        } else if (posPrefix === "MED") {
          const split = state.currentFormation.split("-");
          activeStarters = parseInt(split[1]);
        } else if (posPrefix === "DEL") {
          activeStarters = parseInt(state.currentFormation.split("-")[2]);
        }

        for (let i = 1; i <= activeStarters; i++) {
          const slot = `${posPrefix}_${i}`;
          if (!newLineup[slot]) {
            assignedSlot = slot;
            found = true;
            break;
          }
        }

        if (!found) {
          const subSlot = `SUB_${posPrefix}`;
          if (!newLineup[subSlot]) {
            assignedSlot = subSlot;
          }
        }
      }

      if (!assignedSlot) {
        // Fallback: put anywhere empty
        state.addNotification("No hay espacio libre directo. Por favor vende primero.", "warning");
        return false;
      }

      newLineup[assignedSlot] = playerId;
      
      set({
        lineup: newLineup,
        bank: Math.round((state.bank - player.price) * 10) / 10,
        transfersLeft: Math.max(0, state.transfersLeft - 1)
      });

      state.addNotification(`${player.name} comprado por ${player.price}M.`, "success");
      state.unlockAchievement("a1");
      state.gainXp(40);
      syncToSupabase(get());
      return true;
    },

    sellPlayer: (playerId) => {
      const state = get();
      const player = state.players.find(p => p.id === playerId);
      if (!player) return false;

      // Check if in team
      const lineupEntries = Object.entries(state.lineup);
      const foundEntry = lineupEntries.find(([_, id]) => id === playerId);
      if (!foundEntry) {
        state.addNotification(`${player.name} no está en tu equipo.`, "warning");
        return false;
      }

      const slot = foundEntry[0];
      const newLineup = { ...state.lineup };
      
      // Delete or set to empty
      newLineup[slot] = "";

      set({
        lineup: newLineup,
        bank: Math.round((state.bank + player.price) * 10) / 10,
        transfersLeft: Math.max(0, state.transfersLeft - 1)
      });

      state.addNotification(`${player.name} vendido por ${player.price}M.`, "warning");
      state.gainXp(30);
      syncToSupabase(get());
      return true;
    },

    setCaptain: (playerId) => {
      set({ captainId: playerId });
      get().addNotification(`Capitán asignado: ${get().players.find(p => p.id === playerId)?.name}`, "info");
      syncToSupabase(get());
    },

    setViceCaptain: (playerId) => {
      set({ viceCaptainId: playerId });
      get().addNotification(`Subcapitán asignado: ${get().players.find(p => p.id === playerId)?.name}`, "info");
      syncToSupabase(get());
    },

    swapPlayers: (starterSlot, benchSlot) => {
      set((state) => {
        const newLineup = { ...state.lineup };
        const temp = newLineup[starterSlot];
        newLineup[starterSlot] = newLineup[benchSlot];
        newLineup[benchSlot] = temp;
        return { lineup: newLineup };
      });
      
      const p1 = get().players.find(p => p.id === get().lineup[starterSlot]);
      const p2 = get().players.find(p => p.id === get().lineup[benchSlot]);
      get().addNotification(`Cambio realizado: ${p2?.name} por ${p1?.name}`, "success");
      get().gainXp(15);
      syncToSupabase(get());
    },

    startSimulation: () => {
      const state = get();
      if (state.simulationActive) return;

      // Reset matches and scores first
      set({
        simulationActive: true,
        simulationMinute: 0,
        roundPoints: 0,
        players: mockPlayers.map(p => ({ ...p, roundPoints: 0, stats: { ...p.stats, goals: 0, assists: 0, cleanSheets: 0, saves: 0, yellowCards: 0, redCards: 0 } })),
        matches: mockMatches.map(m => ({ ...m, status: "live", homeScore: 0, awayScore: 0, minute: 0, events: [] }))
      });

      get().addNotification("🚀 ¡Ha arrancado la fecha de la Liga Promerica! Sigue los partidos en vivo.", "success");

      simInterval = setInterval(() => {
        const currentMinute = get().simulationMinute;
        if (currentMinute >= 90) {
          get().stopSimulation();
          return;
        }

        const nextMinute = currentMinute + 5;
        set({ simulationMinute: nextMinute });

        // Update all matches
        set((state) => {
          const updatedMatches = state.matches.map((m) => {
            if (m.status !== "live") return m;
            
            // Check if there are prescripted events for this match in this minute block
            const matchEvents = SIMULATION_TIMELINE_EVENTS[m.id] || [];
            const newEventsInMinute = matchEvents.filter(
              (e) => e.minute > currentMinute && e.minute <= nextMinute
            );

            let homeScore = m.homeScore;
            let awayScore = m.awayScore;
            const updatedEvents = [...m.events];

            newEventsInMinute.forEach((evt) => {
              updatedEvents.push({
                minute: evt.minute,
                type: evt.type,
                player: evt.player,
                playerId: evt.playerId,
                details: evt.details
              });

              if (evt.type === "goal") {
                if (evt.team === m.homeTeam) homeScore++;
                else awayScore++;
              }
            });

            return {
              ...m,
              minute: nextMinute,
              homeScore,
              awayScore,
              events: updatedEvents,
              status: (nextMinute === 90 ? "finished" : "live") as "scheduled" | "live" | "finished"
            };
          });

          // Calculate players points based on events
          const newPlayers = state.players.map((p) => {
            let pts = 0;
            let played = false;

            // Basic minute participation
            if (nextMinute >= 60) {
              pts += 2; // Played > 60 min
              played = true;
            } else if (nextMinute > 0) {
              pts += 1; // Played < 60 min
              played = true;
            }

            // Find all events relating to this player in this simulation round
            updatedMatches.forEach((m) => {
              m.events.forEach((evt) => {
                if (evt.playerId === p.id) {
                  if (evt.type === "goal") {
                    if (p.position === "DEL") pts += 4;
                    else if (p.position === "MED") pts += 5;
                    else pts += 6; // DEF / POR
                  }
                  if (evt.type === "yellowCard") pts -= 1;
                  if (evt.type === "redCard") pts -= 3;
                  if (evt.type === "ownGoal") pts -= 2;
                  if (evt.type === "save") pts += 1;
                  if (evt.type === "penaltySave") pts += 5;
                }

                // Check assists
                const originalEvent = SIMULATION_TIMELINE_EVENTS[m.id]?.find(
                  (oe) => oe.minute === evt.minute && oe.type === "goal"
                );
                if (originalEvent && originalEvent.assistPlayerId === p.id) {
                  pts += 3;
                }
              });

              // Clean sheet bonus (added at minute 90)
              if (nextMinute === 90 && played) {
                const isHome = p.team === m.homeTeam;
                const isAway = p.team === m.awayTeam;
                
                if (isHome && m.awayScore === 0) {
                  if (p.position === "POR" || p.position === "DEF") pts += 4;
                  if (p.position === "MED") pts += 1;
                }
                if (isAway && m.homeScore === 0) {
                  if (p.position === "POR" || p.position === "DEF") pts += 4;
                  if (p.position === "MED") pts += 1;
                }
              }
            });

            return {
              ...p,
              roundPoints: pts
            };
          });

          // Calculate user's live round score based on starters lineup
          let userPts = 0;
          Object.entries(state.lineup).forEach(([slot, pid]) => {
            // Only starters score points
            if (slot.startsWith("SUB") || !pid) return;

            const player = newPlayers.find((p) => p.id === pid);
            if (!player) return;

            let playerRoundPts = player.roundPoints;
            if (pid === state.captainId) {
              playerRoundPts *= 2; // Double for captain
            }
            userPts += playerRoundPts;
          });

          // Trigger confetti if a starter goals or performs penalty save!
          const hasBigEvent = updatedMatches.some(m => 
            m.events.some(e => e.minute > currentMinute && e.minute <= nextMinute && (e.type === "goal" || e.type === "penaltySave") && Object.values(state.lineup).slice(0, 11).includes(e.playerId))
          );
          if (hasBigEvent && confettiFn) {
            confettiFn({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
          }

          return {
            matches: updatedMatches,
            players: newPlayers,
            roundPoints: userPts
          };
        });

      }, 1500);
    },

    stopSimulation: () => {
      if (simInterval) clearInterval(simInterval);
      set((state) => {
        // Add round points to total points
        const updatedTotal = state.totalPoints + state.roundPoints;
        const matchesFinished = state.matches.map(m => ({ ...m, status: "finished" as const, minute: 90 }));
        
        get().addNotification(`🏁 Jornada finalizada. Sumaste ${state.roundPoints} puntos. ¡Nueva posición en la tabla!`, "success");
        
        if (state.roundPoints >= 30) {
          get().unlockAchievement("a3");
        }

        // Simulating leaderboard update
        const updatedLeagues = state.leagues.map(league => {
          const sortedRankings = league.rankings.map(r => {
            if (r.name.includes("Tú")) {
              return { ...r, points: r.points + state.roundPoints, change: "up" as const };
            }
            // Add a random amount of points to rivals to make it look alive
            const rivalAdd = Math.floor(Math.random() * 20) + 10;
            return { ...r, points: r.points + rivalAdd };
          }).sort((a, b) => b.points - a.points)
            .map((r, idx) => ({ ...r, rank: idx + 1 }));

          return { ...league, rankings: sortedRankings };
        });

        // Trigger major confetti for matchday end
        if (confettiFn) {
          confettiFn({ particleCount: 200, spread: 100 });
        }

        return {
          simulationActive: false,
          totalPoints: updatedTotal,
          leagues: updatedLeagues,
          matches: matchesFinished
        };
      });
      get().gainXp(100);
      syncToSupabase(get());
    },

    resetSimulation: () => {
      if (simInterval) clearInterval(simInterval);
      set({
        simulationActive: false,
        simulationMinute: 0,
        roundPoints: 0,
        players: mockPlayers.map(p => ({ ...p, roundPoints: 0 })),
        matches: mockMatches.map(m => ({ ...m, status: "scheduled", homeScore: 0, awayScore: 0, minute: 0, events: [] }))
      });
      get().addNotification("Simulación reiniciada. Los partidos volvieron al estado programado.", "info");
    },

    addNotification: (text, type) => {
      const id = "n_" + Date.now();
      set((state) => ({
        notifications: [
          { id, text, time: "Ahora", type },
          ...state.notifications.slice(0, 9) // Limit to 10
        ]
      }));
    },

    unlockAchievement: (id) => {
      set((state) => {
        const ach = state.achievements.map((a) => {
          if (a.id === id && !a.unlocked) {
            get().addNotification(`🏆 Logro desbloqueado: ${a.title}`, "success");
            get().gainXp(a.xp);
            return { ...a, unlocked: true };
          }
          return a;
        });
        return { achievements: ach };
      });
    },

    gainXp: (amount) => {
      set((state) => {
        let newXp = state.userXp + amount;
        let newLevel = state.userLevel;
        if (newXp >= 1000) {
          newXp -= 1000;
          newLevel += 1;
          get().addNotification(`🎉 ¡Felicidades! Subiste al nivel ${newLevel} de Manager.`, "success");
          if (confettiFn) {
            confettiFn({ particleCount: 50, angle: 60, spread: 55, origin: { x: 0 } });
            confettiFn({ particleCount: 50, angle: 120, spread: 55, origin: { x: 1 } });
          }
        }
        return { userXp: newXp, userLevel: newLevel };
      });
    },

    addChatMessage: (text) => {
      const state = get();
      const id = "msg_" + Date.now();
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      const newMsg: ChatMessage = {
        id,
        sender: `${state.userTeamName} (Tú)`,
        avatar: "⚽",
        text,
        time,
        reactions: []
      };

      set((state) => ({
        chatMessages: [...state.chatMessages, newMsg]
      }));

      // Simulate a response from league rivals after 1-2 seconds
      setTimeout(() => {
        const responses = [
          "Jajaja ya veremos, mi equipo anda fuerte.",
          "Fijo mete autogol Marcel entonces 😂",
          "Eso dice siempre y termina metiendo sólo a los defensas de Saprissa en el arco.",
          "¡Al suave! Que Cartago hoy saca la casta en el Fello Meza.",
          "Ojo con Andy Rojas, esa joyita nos va a dar muchos puntos a los que sí sabemos."
        ];
        const rivals = ["Chepe Centro United", "Tibás Rules", "Muñecos Cartago"];
        const randomRival = rivals[Math.floor(Math.random() * rivals.length)];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        const respId = "msg_resp_" + Date.now();
        const respTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        set((state) => ({
          chatMessages: [
            ...state.chatMessages,
            { id: respId, sender: randomRival, avatar: randomRival.includes("Tibás") ? "🦁" : randomRival.includes("Muñecos") ? "🏰" : "🇨🇷", text: randomResponse, time: respTime, reactions: [] }
          ]
        }));
        
        get().addNotification(`Nuevo mensaje de ${randomRival} en la liga privada.`, "info");
      }, 2000);
    },

    addReaction: (msgId, emoji) => {
      set((state) => {
        const updated = state.chatMessages.map((msg) => {
          if (msg.id === msgId) {
            const rx = [...msg.reactions];
            if (rx.includes(emoji)) {
              return { ...msg, reactions: rx.filter(e => e !== emoji) };
            }
            return { ...msg, reactions: [...rx, emoji] };
          }
          return msg;
        });
        return { chatMessages: updated };
      });
    },

    sendAiMessage: (text) => {
      const state = get();
      const idUser = "ai_msg_" + Date.now();
      const userMsg = { id: idUser, role: "user" as const, text };
      
      set((state) => ({
        aiHistory: [...state.aiHistory, userMsg]
      }));

      get().addNotification("Fantasy AI está pensando...", "info");

      setTimeout(() => {
        let aiText = "";
        let data: any = null;

        // Custom responses based on keywords
        const lowerText = text.toLowerCase();
        if (lowerText.includes("capitán") || lowerText.includes("capitan")) {
          aiText = "Analizando métricas avanzadas y coeficientes de dificultad de la fecha:\n\n" +
                   "Te recomiendo encarecidamente asignar la capitanía a **Marcel Hernández (CS Herediano)**.\n\n" +
                   "* **Razón 1**: Tiene el mayor índice de forma actual de la liga (9.2 puntos/partido).\n" +
                   "* **Razón 2**: Se enfrenta a Cartaginés de local, equipo al que históricamente le anota con facilidad.\n" +
                   "* **Alternativa diferencial**: **Mariano Torres (Deportivo Saprissa)** si buscas puntos en el Clásico por tiros libres o asistencias.";
          data = {
            chartType: "radar",
            title: "Comparación de Candidatos a Capitán",
            labels: ["Forma", "Goles Esp.", "Asist. Esp.", "Facilidad Rival", "Penales"],
            datasets: [
              { name: "Marcel Hernández", data: [95, 90, 40, 85, 95] },
              { name: "Mariano Torres", data: [85, 60, 95, 75, 80] },
              { name: "Celso Borges", data: [75, 45, 80, 80, 50] }
            ]
          };
        } else if (lowerText.includes("fichar") || lowerText.includes("compra") || lowerText.includes("transferencia")) {
          aiText = "Revisando el mercado de transferencias para optimizar tu presupuesto:\n\n" +
                   "**Opción Premium**: **César Yanis (San Carlos)** (7.0M). Su volumen de pases clave y tiros libres lo hacen el mediocampista más rentable del momento.\n\n" +
                   "**Opción Económica**: **Yurguin Román (San Carlos)** (4.8M). Es defensor, cobra tiros de esquina y lleva 4 asistencias en el torneo. ¡Una ganga!\n\n" +
                   "**Alerta de venta**: Debes deshacerte de **Yeltsin Tejeda (Herediano)** inmediatamente ya que está lesionado y su precio bajará.";
          data = {
            chartType: "bar",
            title: "Retorno de Puntos por Millón (Forma / Costo)",
            categories: ["Y. Román", "C. Yanis", "K. Briceño", "M. Torres", "M. Hernández"],
            values: [1.29, 1.05, 1.28, 0.88, 0.93] // ratio points/cost
          };
        } else if (lowerText.includes("calendario") || lowerText.includes("dificultad")) {
          aiText = "Aquí tienes el análisis de dificultad de calendario de los próximos 3 encuentros (1 = Fácil, 5 = Muy Difícil):\n\n" +
                   "* **AD San Carlos**: Dificultad Promedio: **1.6** (Guanacasteca [L], Santos [V], Santa Ana [L]). ¡Ficha jugadores de San Carlos ya!\n" +
                   "* **Deportivo Saprissa**: Dificultad Promedio: **2.3** (Alajuelense [L], Sporting [V], Liberia [L]).\n" +
                   "* **LD Alajuelense**: Dificultad Promedio: **3.6** (Saprissa [V], Herediano [L], Cartaginés [V]). Evita duplicar defensas manudos.";
          data = {
            chartType: "line",
            title: "Tendencia de Dificultad de Próximos Rivales",
            rounds: ["Fecha 16", "Fecha 17", "Fecha 18"],
            teams: [
              { name: "San Carlos (Fácil)", data: [2, 1, 2] },
              { name: "Saprissa (Medio)", data: [4, 2, 1] },
              { name: "Alajuelense (Difícil)", data: [4, 5, 3] }
            ]
          };
        } else {
          aiText = "He analizado tu plantilla actual (**" + state.userTeamName + "**). \n\n" +
                   "Tu alineación cuenta con una sólida base (Mariano Torres y Waston), pero tienes **8.5M en el banco**. Te sugiero usar ese dinero excedente para reemplazar a un defensor de bajo costo por un mediocampista ofensivo de gran rendimiento como **César Yanis** o un delantero top como **Jonathan Moya**.\n\n" +
                   "¿Quieres que haga una simulación de cuántos puntos obtendrías si realizas estos traspasos?";
        }

        const idAi = "ai_msg_resp_" + Date.now();
        set((state) => ({
          aiHistory: [
            ...state.aiHistory,
            { id: idAi, role: "assistant" as const, text: aiText, data }
          ]
        }));
        
        get().unlockAchievement("a4");
        get().gainXp(50);
      }, 1500);
    }
  };
});
