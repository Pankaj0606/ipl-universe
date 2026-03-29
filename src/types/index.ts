// ─── Team Types ───────────────────────────────────────────────────────────────

export interface IPLTeam {
  id: string;
  name: string;
  shortName: string;
  city: string;
  colorKey: keyof typeof TEAM_COLORS;
  primaryColor: string;
  secondaryColor: string;
  logo: string;
  homeGround: string;
  titlesWon: number[];
  captain: string;
  coach: string;
  founded: number;
}

export const TEAM_COLORS = {
  mi: { primary: "#004BA0", secondary: "#D4AF37" },
  csk: { primary: "#FFCB05", secondary: "#1D3461" },
  rcb: { primary: "#D4211C", secondary: "#1A1A1A" },
  kkr: { primary: "#2E0854", secondary: "#B8860B" },
  srh: { primary: "#FF822A", secondary: "#1A1A1A" },
  dc: { primary: "#0078BC", secondary: "#EF1C25" },
  rr: { primary: "#EA1A85", secondary: "#254AA5" },
  pbks: { primary: "#AA4545", secondary: "#DCDDDF" },
  lsg: { primary: "#A0C4E2", secondary: "#00539C" },
  gt: { primary: "#1C1C1C", secondary: "#D4AF37" },
} as const;

// ─── Standings Types ───────────────────────────────────────────────────────────

export interface StandingsRow {
  rank: number;
  team: IPLTeam;
  played: number;
  won: number;
  lost: number;
  noResult: number;
  points: number;
  nrr: number;
  form: MatchResult[];
  runsScored: number;
  oversFaced: number;
  runsConceded: number;
  oversBowled: number;
  qualificationStatus: "qualified" | "in-contention" | "eliminated" | "unknown";
}

export type MatchResult = "W" | "L" | "N" | "NR";

// ─── Match Types ──────────────────────────────────────────────────────────────

export interface Match {
  id: string;
  date: string;
  team1: IPLTeam;
  team2: IPLTeam;
  venue: Venue;
  result?: MatchSummary;
  status: "upcoming" | "live" | "completed";
  matchNumber: number;
  season: number;
}

export interface MatchSummary {
  winner: string;
  margin: string;
  marginType: "runs" | "wickets";
  team1Score: InningsScore;
  team2Score: InningsScore;
  playerOfMatch: string;
}

export interface InningsScore {
  runs: number;
  wickets: number;
  overs: number;
}

// ─── Player Types ─────────────────────────────────────────────────────────────

export interface Player {
  id: string;
  name: string;
  shortName: string;
  team: string;
  role: "Batsman" | "Bowler" | "All-Rounder" | "Wicket-Keeper";
  nationality: string;
  age: number;
  image: string;
  battingStats: BattingStats;
  bowlingStats: BowlingStats;
  isCapped: boolean;
  auctionPrice?: number;
  jerseyNumber?: number;
}

export interface BattingStats {
  matches: number;
  innings: number;
  runs: number;
  highScore: number;
  average: number;
  strikeRate: number;
  fifties: number;
  hundreds: number;
  fours: number;
  sixes: number;
  notOuts: number;
}

export interface BowlingStats {
  matches: number;
  innings: number;
  wickets: number;
  economy: number;
  average: number;
  strikeRate: number;
  bestBowling: string;
  fourWickets: number;
  fiveWickets: number;
  maidens: number;
}

// ─── Venue Types ──────────────────────────────────────────────────────────────

export interface Venue {
  id: string;
  name: string;
  shortName: string;
  city: string;
  state: string;
  capacity: number;
  latitude: number;
  longitude: number;
  homeTeam: string;
  established: number;
  image?: string;
  stats: VenueStats;
}

export interface VenueStats {
  totalMatches: number;
  avgFirstInningsScore: number;
  avgSecondInningsScore: number;
  highestScore: number;
  lowestScore: number;
  battingFirst: number;
  fieldingFirst: number;
  teamWins: Record<string, number>;
}

// ─── NRR Calculator Types ─────────────────────────────────────────────────────

export interface NRRScenario {
  teamId: string;
  currentNRR: number;
  currentPoints: number;
  gamesLeft: number;
  requiredNRR?: number;
  scenarios: QualificationScenario[];
}

export interface QualificationScenario {
  description: string;
  isQualified: boolean;
  requiredOutcome: string;
  probability: "high" | "medium" | "low";
}

export interface NRRCalculatorInput {
  teamId: string;
  runsScored: number;
  oversFaced: number;
  runsConceded: number;
  oversBowled: number;
  matchRunsScored: number;
  matchOvers: number;
  matchRunsConceded: number;
  matchOversBowled: number;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface CricketDataResponse<T> {
  apikey: string;
  data: T;
  status: string;
  info: {
    hitsToday: number;
    hitsUsed: number;
    hitsLimit: number;
    credits: number;
    server: number;
    offsetRows: number;
    totalRows: number;
    queryTime: number;
    s: number;
    cache: number;
  };
}

export interface LiveScore {
  id: string;
  name: string;
  matchType: string;
  status: string;
  venue: string;
  date: string;
  dateTimeGMT: string;
  teams: string[];
  teamInfo: TeamInfo[];
  score: Score[];
  series_id: string;
  fantasyEnabled: boolean;
  bbbEnabled: boolean;
  hasSquad: boolean;
  matchStarted: boolean;
  matchEnded: boolean;
}

export interface TeamInfo {
  name: string;
  shortname: string;
  img: string;
}

export interface Score {
  r: number;
  w: number;
  o: number;
  inning: string;
}

// ─── Historical Data Types ────────────────────────────────────────────────────

export interface HistoricalSeason {
  year: number;
  winner: string;
  runnerUp: string;
  finalScore: string;
  finalVenue: string;
  orangeCap: string;
  purpleCap: string;
  mvp: string;
  totalMatches: number;
  totalSixes: number;
  totalFours: number;
}
