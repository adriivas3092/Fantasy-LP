export interface MatchEvent {
  minute: number;
  type: "goal" | "assist" | "yellowCard" | "redCard" | "save" | "ownGoal" | "penaltySave";
  player: string;
  playerId: string;
  details?: string;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: "scheduled" | "live" | "finished";
  minute: number;
  events: MatchEvent[];
  dateText: string;
}

export const mockMatches: Match[] = [
  {
    id: "m1",
    homeTeam: "Saprissa",
    awayTeam: "Alajuelense",
    homeScore: 0,
    awayScore: 0,
    status: "scheduled",
    minute: 0,
    events: [],
    dateText: "Sábado 20:00 - Clásico Nacional"
  },
  {
    id: "m2",
    homeTeam: "Herediano",
    awayTeam: "Cartaginés",
    homeScore: 0,
    awayScore: 0,
    status: "scheduled",
    minute: 0,
    events: [],
    dateText: "Sábado 17:00"
  },
  {
    id: "m3",
    homeTeam: "SanCarlos",
    awayTeam: "Guanacasteca",
    homeScore: 0,
    awayScore: 0,
    status: "scheduled",
    minute: 0,
    events: [],
    dateText: "Domingo 15:00"
  },
  {
    id: "m4",
    homeTeam: "Sporting",
    awayTeam: "Liberia",
    homeScore: 0,
    awayScore: 0,
    status: "scheduled",
    minute: 0,
    events: [],
    dateText: "Lunes 19:00"
  }
];

// Prescripted events that will trigger chronologically when the user presses the "Simular Jornada" button.
// This allows us to simulate the Matchday Live experience in a highly visual way.
export const SIMULATION_TIMELINE_EVENTS: Record<string, { minute: number; type: MatchEvent["type"]; team: string; player: string; playerId: string; assistPlayer?: string; assistPlayerId?: string; details?: string }[]> = {
  m1: [
    { minute: 12, type: "yellowCard", team: "Alajuelense", player: "L. Moreira", playerId: "p2", details: "Reclamos al árbitro" },
    { minute: 28, type: "save", team: "Saprissa", player: "E. Alvarado", playerId: "p1", details: "Remate potente de Moya" },
    { minute: 34, type: "goal", team: "Saprissa", player: "K. Waston", playerId: "p5", assistPlayer: "M. Torres", assistPlayerId: "p11", details: "Cabezazo tras tiro de esquina" },
    { minute: 58, type: "goal", team: "Alajuelense", player: "J. Moya", playerId: "p19", assistPlayer: "C. Borges", assistPlayerId: "p12", details: "Definición cruzada de derecha" },
    { minute: 72, type: "penaltySave", team: "Saprissa", player: "E. Alvarado", playerId: "p1", details: "Detiene penal a Joel Campbell" },
    { minute: 86, type: "goal", team: "Saprissa", player: "M. Torres", playerId: "p11", assistPlayer: "J. Brenes", assistPlayerId: "p16", details: "Tiro libre magistral al ángulo" }
  ],
  m2: [
    { minute: 15, type: "goal", team: "Herediano", player: "M. Hernández", playerId: "p18", assistPlayer: "A. Rojas", assistPlayerId: "p22", details: "Remate al ras en el área chica" },
    { minute: 42, type: "goal", team: "Cartaginés", player: "M. Ureña", playerId: "p21", assistPlayer: "A. Guevara", assistPlayerId: "p14", details: "Contragolpe letal conducido por Guevara" },
    { minute: 61, type: "yellowCard", team: "Herediano", player: "M. Hernández", playerId: "p18", details: "Falta táctica en media cancha" },
    { minute: 77, type: "goal", team: "Herediano", player: "M. Hernández", playerId: "p18", details: "Penal cobrado con frialdad" },
    { minute: 90, type: "save", team: "Cartaginés", player: "K. Briceño", playerId: "p4", details: "Desvío a mano cambiada tras tiro de Andy Rojas" }
  ],
  m3: [
    { minute: 22, type: "goal", team: "SanCarlos", player: "C. Yanis", playerId: "p17", assistPlayer: "Y. Román", assistPlayerId: "p8", details: "Volea tras centro pasado" },
    { minute: 54, type: "save", team: "Guanacasteca", player: "Y. Molina", playerId: "p10", details: "Cierre defensivo heroico en la línea" },
    { minute: 68, type: "goal", team: "SanCarlos", player: "Y. Román", playerId: "p8", details: "Tiro libre directo desviado por la barrera" },
    { minute: 81, type: "yellowCard", team: "Guanacasteca", player: "Y. Molina", playerId: "p10", details: "Entrada a destiempo" }
  ],
  m4: [
    { minute: 44, type: "save", team: "Sporting", player: "Esteban Alvarado", playerId: "p1", details: "Parada sencilla en tiro de esquina" },
    { minute: 70, type: "yellowCard", team: "Sporting", player: "Joseph Bolaños", playerId: "p13", details: "Simulación en el área" }
  ]
};
