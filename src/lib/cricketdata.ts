import type { CricketDataResponse, LiveScore } from "@/types";

const BASE_URL = "https://api.cricapi.com/v1";
const API_KEY = process.env.CRICKETDATA_API_KEY!;

// ─── Generic Fetcher ─────────────────────────────────────────────────────────

async function cricketFetch<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  const url = new URL(`${BASE_URL}/${endpoint}`);
  url.searchParams.set("apikey", API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), {
    next: { revalidate: 60 }, // ISR: revalidate every 60s
  });

  if (!res.ok) {
    throw new Error(`CricketData API error: ${res.status} ${res.statusText}`);
  }

  const json: CricketDataResponse<T> = await res.json();

  if (json.status !== "success") {
    throw new Error(`CricketData API returned error status`);
  }

  return json.data;
}

// ─── Series / IPL ─────────────────────────────────────────────────────────────

export async function getIPLSeries() {
  return cricketFetch<any[]>("series", { search: "Indian Premier League 2025" });
}

export async function getSeriesMatches(seriesId: string) {
  return cricketFetch<any[]>("series_info", { id: seriesId });
}

// ─── Matches ─────────────────────────────────────────────────────────────────

export async function getLiveMatches(): Promise<LiveScore[]> {
  return cricketFetch<LiveScore[]>("currentMatches", { offset: "0" });
}

export async function getMatchInfo(matchId: string) {
  return cricketFetch<any>("match_info", { id: matchId });
}

export async function getMatchScorecard(matchId: string) {
  return cricketFetch<any>("match_scorecard", { id: matchId });
}

// ─── Players ─────────────────────────────────────────────────────────────────

export async function searchPlayer(name: string) {
  return cricketFetch<any[]>("players", { search: name, offset: "0" });
}

export async function getPlayerInfo(playerId: string) {
  return cricketFetch<any>("players_info", { id: playerId });
}

// ─── Standings ────────────────────────────────────────────────────────────────

export async function getSeriesPoints(seriesId: string) {
  return cricketFetch<any>("series_points", { id: seriesId });
}

// ─── NRR Calculation Utility ─────────────────────────────────────────────────

export function calculateNRR(
  runsScored: number,
  oversFaced: number,
  runsConceded: number,
  oversBowled: number
): number {
  if (oversFaced === 0 || oversBowled === 0) return 0;
  const runRateFor = runsScored / oversFaced;
  const runRateAgainst = runsConceded / oversBowled;
  return parseFloat((runRateFor - runRateAgainst).toFixed(3));
}

export function calculateNewNRR(
  currentRunsScored: number,
  currentOversFaced: number,
  currentRunsConceded: number,
  currentOversBowled: number,
  newRunsScored: number,
  newOversFaced: number,
  newRunsConceded: number,
  newOversBowled: number
): number {
  return calculateNRR(
    currentRunsScored + newRunsScored,
    currentOversFaced + newOversFaced,
    currentRunsConceded + newRunsConceded,
    currentOversBowled + newOversBowled
  );
}

// ─── What-If NRR Scenarios ────────────────────────────────────────────────────

export function calculateRequiredMarginToImproveNRR(
  currentRunsFor: number,
  currentOversFor: number,
  currentRunsAgainst: number,
  currentOversAgainst: number,
  targetNRR: number,
  matchOvers: number = 20
): {
  batting: { runs: number; nrr: number };
  bowling: { maxRunsConcede: number; nrr: number };
} {
  // If batting first — what runs needed to achieve target NRR?
  let bestBattingRuns = 0;
  let bestBattingNRR = -99;

  for (let runs = 50; runs <= 300; runs += 1) {
    const nrr = calculateNewNRR(
      currentRunsFor, currentOversFor,
      currentRunsAgainst, currentOversAgainst,
      runs, matchOvers, 100, matchOvers // assuming opponent scores 100
    );
    if (nrr >= targetNRR && bestBattingNRR < nrr) {
      bestBattingRuns = runs;
      bestBattingNRR = nrr;
    }
  }

  // If bowling — what max runs can be conceded?
  let maxRunsConcede = 0;
  let bowlingNRR = -99;

  for (let oppRuns = 50; oppRuns <= 250; oppRuns += 1) {
    const nrr = calculateNewNRR(
      currentRunsFor, currentOversFor,
      currentRunsAgainst, currentOversAgainst,
      150, matchOvers, // assuming team scores 150
      oppRuns, matchOvers
    );
    if (nrr >= targetNRR) {
      maxRunsConcede = oppRuns;
      bowlingNRR = nrr;
      break;
    }
  }

  return {
    batting: { runs: bestBattingRuns, nrr: bestBattingNRR },
    bowling: { maxRunsConcede, nrr: bowlingNRR },
  };
}
