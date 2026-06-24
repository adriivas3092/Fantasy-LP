export interface PlayerStats {
  goals: number;
  assists: number;
  cleanSheets: number;
  saves: number;
  penaltySaves: number;
  recoveries: number;
  keyPasses: number;
  minutesPlayed: number;
  yellowCards: number;
  redCards: number;
  ownGoals: number;
}

export interface PricePoint {
  round: number;
  price: number;
}

export interface Player {
  id: string;
  name: string;
  fullName: string;
  team: string;
  teamColor: string;
  teamLogo: string;
  position: "POR" | "DEF" | "MED" | "DEL";
  price: number;
  points: number;
  roundPoints: number;
  form: number;
  selectedPct: number;
  status: "available" | "injured" | "suspended" | "doubtful";
  chanceOfPlaying: number; // percentage (0 - 100)
  stats: PlayerStats;
  recentPerformance: number[]; // points in last 5 games
  priceHistory: PricePoint[];
  aiRecommendation: string;
  aiRating: number; // 0 - 100
  injuryDetails?: string;
}

export const TEAMS_INFO: Record<string, { name: string; color: string; logoText: string; bgClass: string }> = {
  Saprissa: { name: "Deportivo Saprissa", color: "#800020", logoText: "SAP", bgClass: "bg-[#800020]" },
  Alajuelense: { name: "L.D. Alajuelense", color: "#DA291C", logoText: "LDA", bgClass: "bg-[#DA291C]" },
  Herediano: { name: "C.S. Herediano", color: "#FCD116", logoText: "CSH", bgClass: "bg-[#FCD116]" },
  Cartaginés: { name: "C.S. Cartaginés", color: "#0056B3", logoText: "CSC", bgClass: "bg-[#0056B3]" },
  SanCarlos: { name: "A.D. San Carlos", color: "#002F6C", logoText: "ADC", bgClass: "bg-[#002F6C]" },
  Guanacasteca: { name: "A.D. Guanacasteca", color: "#00A859", logoText: "ADG", bgClass: "bg-[#00A859]" },
  Sporting: { name: "Sporting F.C.", color: "#000000", logoText: "SFC", bgClass: "bg-[#111111]" },
  Liberia: { name: "Municipal Liberia", color: "#FFD700", logoText: "LIB", bgClass: "bg-[#CCAC00]" }
};

export const mockPlayers: Player[] = [
  // GOALKEEPERS
  {
    id: "p1",
    name: "E. Alvarado",
    fullName: "Esteban Alvarado",
    team: "Saprissa",
    teamColor: "#800020",
    teamLogo: "SAP",
    position: "POR",
    price: 5.5,
    points: 78,
    roundPoints: 0,
    form: 6.4,
    selectedPct: 28.4,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 0,
      assists: 0,
      cleanSheets: 8,
      saves: 45,
      penaltySaves: 2,
      recoveries: 12,
      keyPasses: 0,
      minutesPlayed: 1440,
      yellowCards: 1,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [6, 7, 2, 8, 9],
    priceHistory: [
      { round: 1, price: 5.0 },
      { round: 5, price: 5.2 },
      { round: 10, price: 5.4 },
      { round: 15, price: 5.5 }
    ],
    aiRating: 88,
    aiRecommendation: "Esteban Alvarado mantiene un excelente promedio de paradas y el Saprissa tiene 3 partidos seguidos de local. Compra muy recomendada."
  },
  {
    id: "p2",
    name: "L. Moreira",
    fullName: "Leonel Moreira",
    team: "Alajuelense",
    teamColor: "#DA291C",
    teamLogo: "LDA",
    position: "POR",
    price: 5.3,
    points: 72,
    roundPoints: 0,
    form: 5.2,
    selectedPct: 22.1,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 0,
      assists: 0,
      cleanSheets: 7,
      saves: 38,
      penaltySaves: 1,
      recoveries: 15,
      keyPasses: 1,
      minutesPlayed: 1350,
      yellowCards: 2,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [2, 6, 6, 2, 7],
    priceHistory: [
      { round: 1, price: 5.2 },
      { round: 8, price: 5.1 },
      { round: 12, price: 5.3 }
    ],
    aiRating: 82,
    aiRecommendation: "Moreira es consistente, pero la defensa de la Liga ha concedido más remates últimamente. Mantener en plantilla, evitar fichar a este precio."
  },
  {
    id: "p3",
    name: "A. Cruz",
    fullName: "Aarón Cruz",
    team: "Herediano",
    teamColor: "#FCD116",
    teamLogo: "CSH",
    position: "POR",
    price: 4.8,
    points: 61,
    roundPoints: 0,
    form: 4.0,
    selectedPct: 11.5,
    status: "doubtful",
    chanceOfPlaying: 75,
    injuryDetails: "Molestia muscular leve",
    stats: {
      goals: 0,
      assists: 0,
      cleanSheets: 5,
      saves: 33,
      penaltySaves: 0,
      recoveries: 8,
      keyPasses: 0,
      minutesPlayed: 1170,
      yellowCards: 0,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [6, 1, 3, 2, 0],
    priceHistory: [
      { round: 1, price: 5.0 },
      { round: 10, price: 4.9 },
      { round: 15, price: 4.8 }
    ],
    aiRating: 65,
    aiRecommendation: "Aarón Cruz arrastra molestias físicas. Es mejor buscar alternativas más seguras en el arco para esta jornada."
  },
  {
    id: "p4",
    name: "K. Briceño",
    fullName: "Kevin Briceño",
    team: "Cartaginés",
    teamColor: "#0056B3",
    teamLogo: "CSC",
    position: "POR",
    price: 4.5,
    points: 65,
    roundPoints: 0,
    form: 5.8,
    selectedPct: 15.2,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 0,
      assists: 0,
      cleanSheets: 6,
      saves: 52,
      penaltySaves: 1,
      recoveries: 10,
      keyPasses: 0,
      minutesPlayed: 1440,
      yellowCards: 3,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [8, 3, 6, 6, 2],
    priceHistory: [
      { round: 1, price: 4.3 },
      { round: 6, price: 4.4 },
      { round: 14, price: 4.5 }
    ],
    aiRating: 85,
    aiRecommendation: "Kevin Briceño es el arquero con más paradas de la liga en relación a su costo de 4.5M. Una excelente opción económica."
  },

  // DEFENDERS
  {
    id: "p5",
    name: "K. Waston",
    fullName: "Kendall Waston",
    team: "Saprissa",
    teamColor: "#800020",
    teamLogo: "SAP",
    position: "DEF",
    price: 6.2,
    points: 84,
    roundPoints: 0,
    form: 7.2,
    selectedPct: 35.8,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 4,
      assists: 1,
      cleanSheets: 7,
      saves: 0,
      penaltySaves: 0,
      recoveries: 62,
      keyPasses: 3,
      minutesPlayed: 1350,
      yellowCards: 4,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [15, 6, 2, 8, 5],
    priceHistory: [
      { round: 1, price: 6.0 },
      { round: 5, price: 6.1 },
      { round: 12, price: 6.2 }
    ],
    aiRating: 94,
    aiRecommendation: "Kendall Waston es una amenaza constante en el balón parado (4 goles). Ideal para el capitán si buscas puntos de defensor."
  },
  {
    id: "p6",
    name: "A. Gamboa",
    fullName: "Alexis Gamboa",
    team: "Alajuelense",
    teamColor: "#DA291C",
    teamLogo: "LDA",
    position: "DEF",
    price: 5.6,
    points: 70,
    roundPoints: 0,
    form: 4.8,
    selectedPct: 20.4,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 1,
      assists: 1,
      cleanSheets: 8,
      saves: 0,
      penaltySaves: 0,
      recoveries: 55,
      keyPasses: 2,
      minutesPlayed: 1400,
      yellowCards: 2,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [2, 6, 6, 2, 8],
    priceHistory: [
      { round: 1, price: 5.5 },
      { round: 10, price: 5.6 }
    ],
    aiRating: 80,
    aiRecommendation: "Alexis Gamboa ofrece solidez defensiva y minutos garantizados. El calendario de la Liga se torna complejo las próximas 2 fechas."
  },
  {
    id: "p7",
    name: "H. Quirós",
    fullName: "Haxzel Quirós",
    team: "Herediano",
    teamColor: "#FCD116",
    teamLogo: "CSH",
    position: "DEF",
    price: 5.2,
    points: 63,
    roundPoints: 0,
    form: 3.8,
    selectedPct: 14.8,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 0,
      assists: 3,
      cleanSheets: 5,
      saves: 0,
      penaltySaves: 0,
      recoveries: 48,
      keyPasses: 14,
      minutesPlayed: 1210,
      yellowCards: 3,
      redCards: 1,
      ownGoals: 0
    },
    recentPerformance: [1, 2, 4, 6, 1],
    priceHistory: [
      { round: 1, price: 5.0 },
      { round: 7, price: 5.3 },
      { round: 15, price: 5.2 }
    ],
    aiRating: 72,
    aiRecommendation: "Haxzel sube constantemente al ataque como carrilero (3 asistencias). Sin embargo, su propensión a las tarjetas es un factor de riesgo."
  },
  {
    id: "p8",
    name: "Y. Román",
    fullName: "Yurguin Román",
    team: "San Carlos",
    teamColor: "#002F6C",
    teamLogo: "ADC",
    position: "DEF",
    price: 4.8,
    points: 68,
    roundPoints: 0,
    form: 6.2,
    selectedPct: 18.2,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 2,
      assists: 4,
      cleanSheets: 4,
      saves: 0,
      penaltySaves: 0,
      recoveries: 39,
      keyPasses: 22,
      minutesPlayed: 1380,
      yellowCards: 3,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [12, 5, 2, 7, 5],
    priceHistory: [
      { round: 1, price: 4.4 },
      { round: 4, price: 4.6 },
      { round: 12, price: 4.8 }
    ],
    aiRating: 90,
    aiRecommendation: "Yurguin es el encargado de tiros libres y córners en San Carlos. Gran volumen de centros y asistencias por bajo precio."
  },
  {
    id: "p9",
    name: "J. L. Quirós",
    fullName: "José Luis Quirós",
    team: "Cartaginés",
    teamColor: "#0056B3",
    teamLogo: "CSC",
    position: "DEF",
    price: 4.7,
    points: 54,
    roundPoints: 0,
    form: 4.2,
    selectedPct: 8.9,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 0,
      assists: 2,
      cleanSheets: 4,
      saves: 0,
      penaltySaves: 0,
      recoveries: 42,
      keyPasses: 10,
      minutesPlayed: 1100,
      yellowCards: 1,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [2, 1, 5, 6, 7],
    priceHistory: [
      { round: 1, price: 4.5 },
      { round: 10, price: 4.7 }
    ],
    aiRating: 76,
    aiRecommendation: "Quirós viene en línea ascendente sumando dos porterías a cero seguidas. Fichaje interesante para rotación a bajo costo."
  },
  {
    id: "p10",
    name: "Y. Molina",
    fullName: "Yeison Molina",
    team: "Guanacasteca",
    teamColor: "#00A859",
    teamLogo: "ADG",
    position: "DEF",
    price: 4.4,
    points: 57,
    roundPoints: 0,
    form: 5.0,
    selectedPct: 12.1,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 1,
      assists: 0,
      cleanSheets: 5,
      saves: 0,
      penaltySaves: 0,
      recoveries: 78,
      keyPasses: 2,
      minutesPlayed: 1440,
      yellowCards: 5,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [6, 6, 1, 2, 10],
    priceHistory: [
      { round: 1, price: 4.2 },
      { round: 6, price: 4.3 },
      { round: 14, price: 4.4 }
    ],
    aiRating: 79,
    aiRecommendation: "Líder absoluto de despejes y recuperaciones en Guanacasteca. Suma muchos puntos extra en ligas que premian recuperaciones."
  },

  // MIDFIELDERS
  {
    id: "p11",
    name: "M. Torres",
    fullName: "Mariano Torres",
    team: "Saprissa",
    teamColor: "#800020",
    teamLogo: "SAP",
    position: "MED",
    price: 9.5,
    points: 112,
    roundPoints: 0,
    form: 8.4,
    selectedPct: 42.6,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 5,
      assists: 9,
      cleanSheets: 7,
      saves: 0,
      penaltySaves: 0,
      recoveries: 44,
      keyPasses: 45,
      minutesPlayed: 1200,
      yellowCards: 2,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [8, 12, 10, 5, 7],
    priceHistory: [
      { round: 1, price: 9.0 },
      { round: 4, price: 9.2 },
      { round: 8, price: 9.3 },
      { round: 12, price: 9.5 }
    ],
    aiRating: 98,
    aiRecommendation: "El cerebro morado. Dueño de penales, tiros de esquina y libres. Prácticamente obligatorio tenerlo en el equipo."
  },
  {
    id: "p12",
    name: "C. Borges",
    fullName: "Celso Borges",
    team: "Alajuelense",
    teamColor: "#DA291C",
    teamLogo: "LDA",
    position: "MED",
    price: 8.8,
    points: 95,
    roundPoints: 0,
    form: 6.8,
    selectedPct: 31.2,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 3,
      assists: 6,
      cleanSheets: 8,
      saves: 0,
      penaltySaves: 0,
      recoveries: 82,
      keyPasses: 28,
      minutesPlayed: 1410,
      yellowCards: 1,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [3, 9, 5, 8, 9],
    priceHistory: [
      { round: 1, price: 8.5 },
      { round: 10, price: 8.8 }
    ],
    aiRating: 92,
    aiRecommendation: "Celso equilibra con recuperaciones defensivas y distribución al ataque. Suma de forma consistente sin picos ni bajones."
  },
  {
    id: "p13",
    name: "A. Suárez",
    fullName: "Aarón Suárez",
    team: "Alajuelense",
    teamColor: "#DA291C",
    teamLogo: "LDA",
    position: "MED",
    price: 7.8,
    points: 81,
    roundPoints: 0,
    form: 4.6,
    selectedPct: 19.5,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 4,
      assists: 4,
      cleanSheets: 6,
      saves: 0,
      penaltySaves: 0,
      recoveries: 21,
      keyPasses: 31,
      minutesPlayed: 1100,
      yellowCards: 1,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [2, 1, 10, 2, 8],
    priceHistory: [
      { round: 1, price: 8.0 },
      { round: 10, price: 7.7 },
      { round: 15, price: 7.8 }
    ],
    aiRating: 81,
    aiRecommendation: "Su capacidad de desequilibrio y llegada al área lo hacen peligroso. Una opción diferencial si decide explotar su faceta goleadora."
  },
  {
    id: "p14",
    name: "A. Guevara",
    fullName: "Allen Guevara",
    team: "Cartaginés",
    teamColor: "#0056B3",
    teamLogo: "CSC",
    position: "MED",
    price: 7.2,
    points: 79,
    roundPoints: 0,
    form: 5.6,
    selectedPct: 14.3,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 3,
      assists: 5,
      cleanSheets: 4,
      saves: 0,
      penaltySaves: 0,
      recoveries: 34,
      keyPasses: 24,
      minutesPlayed: 1290,
      yellowCards: 3,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [5, 2, 9, 6, 6],
    priceHistory: [
      { round: 1, price: 7.4 },
      { round: 8, price: 7.1 },
      { round: 15, price: 7.2 }
    ],
    aiRating: 83,
    aiRecommendation: "El 'Cusuco' sigue siendo el motor creativo de los brumosos. Próxima fecha contra un colista es ideal para alinearlo."
  },
  {
    id: "p15",
    name: "Y. Tejeda",
    fullName: "Yeltsin Tejeda",
    team: "Herediano",
    teamColor: "#FCD116",
    teamLogo: "CSH",
    position: "MED",
    price: 6.8,
    points: 62,
    roundPoints: 0,
    form: 3.4,
    selectedPct: 10.1,
    status: "injured",
    chanceOfPlaying: 0,
    injuryDetails: "Esguince de rodilla (2 semanas)",
    stats: {
      goals: 1,
      assists: 2,
      cleanSheets: 4,
      saves: 0,
      penaltySaves: 0,
      recoveries: 65,
      keyPasses: 10,
      minutesPlayed: 1020,
      yellowCards: 4,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [2, 3, 1, 0, 0],
    priceHistory: [
      { round: 1, price: 7.0 },
      { round: 12, price: 6.8 }
    ],
    aiRating: 30,
    aiRecommendation: "Tejeda está lesionado de gravedad media. ¡Vender inmediatamente para liberar presupuesto!"
  },
  {
    id: "p16",
    name: "J. Brenes",
    fullName: "Jefferson Brenes",
    team: "Saprissa",
    teamColor: "#800020",
    teamLogo: "SAP",
    position: "MED",
    price: 6.5,
    points: 75,
    roundPoints: 0,
    form: 6.0,
    selectedPct: 16.5,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 2,
      assists: 4,
      cleanSheets: 6,
      saves: 0,
      penaltySaves: 0,
      recoveries: 58,
      keyPasses: 18,
      minutesPlayed: 1190,
      yellowCards: 5,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [8, 2, 7, 8, 5],
    priceHistory: [
      { round: 1, price: 6.2 },
      { round: 5, price: 6.3 },
      { round: 12, price: 6.5 }
    ],
    aiRating: 87,
    aiRecommendation: "Especialista en balón parado en ausencia de Mariano. Ofrece una gran relación precio/rendimiento en el mediocampo morado."
  },
  {
    id: "p17",
    name: "C. Yanis",
    fullName: "César Yanis",
    team: "San Carlos",
    teamColor: "#002F6C",
    teamLogo: "ADC",
    position: "MED",
    price: 7.0,
    points: 88,
    roundPoints: 0,
    form: 7.4,
    selectedPct: 22.8,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 5,
      assists: 6,
      cleanSheets: 4,
      saves: 0,
      penaltySaves: 0,
      recoveries: 38,
      keyPasses: 29,
      minutesPlayed: 1300,
      yellowCards: 1,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [9, 8, 14, 2, 4],
    priceHistory: [
      { round: 1, price: 6.5 },
      { round: 6, price: 6.8 },
      { round: 12, price: 7.0 }
    ],
    aiRating: 93,
    aiRecommendation: "El panameño es el catalizador ofensivo de los Toros del Norte. Su altísima forma reciente lo convierte en un fichaje top."
  },

  // FORWARDS
  {
    id: "p18",
    name: "M. Hernández",
    fullName: "Marcel Hernández",
    team: "Herediano",
    teamColor: "#FCD116",
    teamLogo: "CSH",
    position: "DEL",
    price: 9.8,
    points: 124,
    roundPoints: 0,
    form: 9.2,
    selectedPct: 48.9,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 12,
      assists: 3,
      cleanSheets: 0,
      saves: 0,
      penaltySaves: 0,
      recoveries: 12,
      keyPasses: 15,
      minutesPlayed: 1320,
      yellowCards: 2,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [16, 9, 8, 12, 6],
    priceHistory: [
      { round: 1, price: 9.2 },
      { round: 5, price: 9.5 },
      { round: 10, price: 9.7 },
      { round: 15, price: 9.8 }
    ],
    aiRating: 99,
    aiRecommendation: "Goleador histórico extranjero de la liga. Marcel está en un estado de forma letal. Es el capitán por defecto de esta jornada."
  },
  {
    id: "p19",
    name: "J. Moya",
    fullName: "Jonathan Moya",
    team: "Alajuelense",
    teamColor: "#DA291C",
    teamLogo: "LDA",
    position: "DEL",
    price: 8.5,
    points: 82,
    roundPoints: 0,
    form: 5.0,
    selectedPct: 17.6,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 6,
      assists: 2,
      cleanSheets: 0,
      saves: 0,
      penaltySaves: 0,
      recoveries: 18,
      keyPasses: 10,
      minutesPlayed: 1120,
      yellowCards: 3,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [2, 8, 2, 10, 5],
    priceHistory: [
      { round: 1, price: 8.5 }
    ],
    aiRating: 80,
    aiRecommendation: "Fuerte juego aéreo y definidor clásico. Ideal si esperas centros constantes de la Liga en partidos de local."
  },
  {
    id: "p20",
    name: "A. Rodríguez",
    fullName: "Ariel Rodríguez",
    team: "Saprissa",
    teamColor: "#800020",
    teamLogo: "SAP",
    position: "DEL",
    price: 8.2,
    points: 78,
    roundPoints: 0,
    form: 4.8,
    selectedPct: 15.4,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 6,
      assists: 1,
      cleanSheets: 0,
      saves: 0,
      penaltySaves: 0,
      recoveries: 9,
      keyPasses: 8,
      minutesPlayed: 980,
      yellowCards: 1,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [6, 2, 2, 8, 6],
    priceHistory: [
      { round: 1, price: 8.3 },
      { round: 10, price: 8.2 }
    ],
    aiRating: 78,
    aiRecommendation: "Comparte minutos en ataque con Sinclair. Riesgo alto de rotación, aunque suele rendir saliendo de la banca."
  },
  {
    id: "p21",
    name: "M. Ureña",
    fullName: "Marco Ureña",
    team: "Cartaginés",
    teamColor: "#0056B3",
    teamLogo: "CSC",
    position: "DEL",
    price: 7.8,
    points: 86,
    roundPoints: 0,
    form: 6.8,
    selectedPct: 24.1,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 7,
      assists: 4,
      cleanSheets: 0,
      saves: 0,
      penaltySaves: 0,
      recoveries: 22,
      keyPasses: 19,
      minutesPlayed: 1250,
      yellowCards: 2,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [9, 2, 6, 8, 9],
    priceHistory: [
      { round: 1, price: 7.0 },
      { round: 5, price: 7.4 },
      { round: 12, price: 7.8 }
    ],
    aiRating: 91,
    aiRecommendation: "Ureña aporta dinamismo y pases clave además de goles. Costo intermedio muy atractivo para complementar el ataque."
  },
  {
    id: "p22",
    name: "A. Rojas",
    fullName: "Andy Rojas",
    team: "Herediano",
    teamColor: "#FCD116",
    teamLogo: "CSH",
    position: "DEL",
    price: 7.5,
    points: 80,
    roundPoints: 0,
    form: 6.2,
    selectedPct: 20.3,
    status: "available",
    chanceOfPlaying: 100,
    stats: {
      goals: 5,
      assists: 5,
      cleanSheets: 0,
      saves: 0,
      penaltySaves: 0,
      recoveries: 35,
      keyPasses: 21,
      minutesPlayed: 1150,
      yellowCards: 4,
      redCards: 0,
      ownGoals: 0
    },
    recentPerformance: [8, 5, 2, 9, 7],
    priceHistory: [
      { round: 1, price: 7.0 },
      { round: 8, price: 7.3 },
      { round: 14, price: 7.5 }
    ],
    aiRating: 89,
    aiRecommendation: "La joya herediana. Genera desequilibrio en banda y pisa área con facilidad. Su precio sigue subiendo, compra recomendada."
  },
  {
    id: "p23",
    name: "J. Venegas",
    fullName: "Johan Venegas",
    team: "Guanacasteca",
    teamColor: "#00A859",
    teamLogo: "ADG",
    position: "DEL",
    price: 7.2,
    points: 59,
    roundPoints: 0,
    form: 4.2,
    selectedPct: 6.8,
    status: "suspended",
    chanceOfPlaying: 0,
    injuryDetails: "Suspensión por acumulación de tarjetas rojas / amarillas",
    stats: {
      goals: 4,
      assists: 1,
      cleanSheets: 0,
      saves: 0,
      penaltySaves: 0,
      recoveries: 15,
      keyPasses: 9,
      minutesPlayed: 890,
      yellowCards: 6,
      redCards: 1,
      ownGoals: 0
    },
    recentPerformance: [2, 0, 5, 2, 0],
    priceHistory: [
      { round: 1, price: 7.6 },
      { round: 8, price: 7.4 },
      { round: 15, price: 7.2 }
    ],
    aiRating: 15,
    aiRecommendation: "Venegas está suspendido esta fecha. Dejar en la banca o vender si requieres efectivo en el ataque."
  }
];
