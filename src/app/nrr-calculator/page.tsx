"use client";
import { useState, useMemo } from "react";
import { Calculator, Info, TrendingUp, TrendingDown, Target, ChevronDown } from "lucide-react";
import { IPL_TEAMS } from "@/data/teams";
import { calculateNRR, calculateNewNRR } from "@/lib/cricketdata";
import { formatNRR, nrrColor, cn } from "@/lib/utils";

// ── Mock current standings for demo (replace with live API data) ──────────────
const DEMO_STANDINGS = [
  { teamId: "mi", points: 14, played: 10, runsFor: 1820, oversFor: 100, runsAgainst: 1750, oversAgainst: 100 },
  { teamId: "csk", points: 12, played: 10, runsFor: 1760, oversFor: 100, runsAgainst: 1720, oversAgainst: 100 },
  { teamId: "rcb", points: 12, played: 10, runsFor: 1800, oversFor: 100, runsAgainst: 1780, oversAgainst: 100 },
  { teamId: "kkr", points: 10, played: 10, runsFor: 1700, oversFor: 100, runsAgainst: 1690, oversAgainst: 100 },
  { teamId: "srh", points: 10, played: 10, runsFor: 1750, oversFor: 100, runsAgainst: 1760, oversAgainst: 100 },
  { teamId: "dc", points: 8, played: 10, runsFor: 1680, oversFor: 100, runsAgainst: 1700, oversAgainst: 100 },
  { teamId: "rr", points: 8, played: 10, runsFor: 1660, oversFor: 100, runsAgainst: 1680, oversAgainst: 100 },
  { teamId: "pbks", points: 6, played: 10, runsFor: 1640, oversFor: 100, runsAgainst: 1700, oversAgainst: 100 },
  { teamId: "lsg", points: 6, played: 10, runsFor: 1620, oversFor: 100, runsAgainst: 1680, oversAgainst: 100 },
  { teamId: "gt", points: 4, played: 10, runsFor: 1580, oversFor: 100, runsAgainst: 1660, oversAgainst: 100 },
];

type ScenarioResult = {
  label: string;
  nrr: number;
  delta: number;
  feasible: boolean;
  description: string;
};

export default function NRRCalculatorPage() {
  const [selectedTeam, setSelectedTeam] = useState(DEMO_STANDINGS[0].teamId);
  const [matchRunsFor, setMatchRunsFor] = useState(170);
  const [matchOversFor, setMatchOversFor] = useState(20);
  const [matchRunsAgainst, setMatchRunsAgainst] = useState(150);
  const [matchOversAgainst, setMatchOversAgainst] = useState(20);
  const [targetNRR, setTargetNRR] = useState(0.5);
  const [activeTab, setActiveTab] = useState<"calculator" | "scenarios">("calculator");

  const teamData = DEMO_STANDINGS.find((t) => t.teamId === selectedTeam)!;
  const team = IPL_TEAMS.find((t) => t.id === selectedTeam)!;

  const currentNRR = useMemo(
    () => calculateNRR(teamData.runsFor, teamData.oversFor, teamData.runsAgainst, teamData.oversAgainst),
    [teamData]
  );

  const newNRR = useMemo(
    () => calculateNewNRR(
      teamData.runsFor, teamData.oversFor,
      teamData.runsAgainst, teamData.oversAgainst,
      matchRunsFor, matchOversFor,
      matchRunsAgainst, matchOversAgainst
    ),
    [teamData, matchRunsFor, matchOversFor, matchRunsAgainst, matchOversAgainst]
  );

  const nrrDelta = newNRR - currentNRR;

  // Scenario generator
  const scenarios: ScenarioResult[] = useMemo(() => {
    const results: ScenarioResult[] = [];
    const margins = [10, 20, 30, 40, 50];
    const overs = 20;

    // Win by runs (bat first)
    for (const margin of margins) {
      const scored = 160 + margin;
      const conceded = 160;
      const nrr = calculateNewNRR(teamData.runsFor, teamData.oversFor, teamData.runsAgainst, teamData.oversAgainst, scored, overs, conceded, overs);
      results.push({
        label: `Win by ${margin} runs`,
        nrr,
        delta: nrr - currentNRR,
        feasible: margin <= 50,
        description: `Score ~${scored}, restrict to ~${conceded}`,
      });
    }

    // Win by wickets (chase)
    const wicketScenarios = [
      { wickets: 2, overs: 19.5, oppRuns: 160 },
      { wickets: 4, overs: 18, oppRuns: 160 },
      { wickets: 6, overs: 16, oppRuns: 160 },
      { wickets: 8, overs: 14, oppRuns: 160 },
    ];
    for (const s of wicketScenarios) {
      const nrr = calculateNewNRR(teamData.runsFor, teamData.oversFor, teamData.runsAgainst, teamData.oversAgainst, 161, s.overs, s.oppRuns, overs);
      results.push({
        label: `Win by ${10 - s.wickets} wickets`,
        nrr,
        delta: nrr - currentNRR,
        feasible: true,
        description: `Chase ${s.oppRuns + 1} in ${s.overs} overs`,
      });
    }

    return results.sort((a, b) => b.delta - a.delta);
  }, [teamData, currentNRR]);

  // What runs needed to reach target NRR
  const runsNeeded = useMemo(() => {
    for (let runs = 100; runs <= 300; runs++) {
      const nrr = calculateNewNRR(teamData.runsFor, teamData.oversFor, teamData.runsAgainst, teamData.oversAgainst, runs, 20, 120, 20);
      if (nrr >= targetNRR) return runs;
    }
    return null;
  }, [teamData, targetNRR]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-5xl text-white">NRR CALCULATOR</h1>
            <p className="text-gray-500 text-sm">Simulate match outcomes and qualification scenarios</p>
          </div>
        </div>
      </div>

      {/* Team Selector */}
      <div className="ipl-card p-5 mb-6">
        <label className="text-xs font-heading uppercase tracking-wider text-gray-500 mb-3 block">
          Select Team
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {DEMO_STANDINGS.map((row) => {
            const t = IPL_TEAMS.find((x) => x.id === row.teamId)!;
            const nrr = calculateNRR(row.runsFor, row.oversFor, row.runsAgainst, row.oversAgainst);
            return (
              <button
                key={row.teamId}
                onClick={() => setSelectedTeam(row.teamId)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all",
                  selectedTeam === row.teamId
                    ? "border-ipl-gold/60 bg-ipl-gold/10"
                    : "border-ipl-dark-border bg-ipl-dark-card hover:border-white/20"
                )}
              >
                <div className="font-heading font-bold text-sm text-white">{t.shortName}</div>
                <div className={cn("text-xs mt-0.5 font-mono", nrrColor(nrr))}>{formatNRR(nrr)}</div>
                <div className="text-xs text-gray-600">{row.points} pts</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Current NRR Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Current NRR", value: formatNRR(currentNRR), color: nrrColor(currentNRR) },
          { label: "Projected NRR", value: formatNRR(newNRR), color: nrrColor(newNRR) },
          { label: "NRR Change", value: (nrrDelta >= 0 ? "+" : "") + nrrDelta.toFixed(3), color: nrrDelta >= 0 ? "text-emerald-400" : "text-red-400" },
        ].map((m) => (
          <div key={m.label} className="ipl-card p-4 text-center">
            <p className="text-xs font-heading uppercase tracking-wider text-gray-500 mb-1">{m.label}</p>
            <p className={cn("font-mono text-2xl font-bold", m.color)}>{m.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(["calculator", "scenarios"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2 rounded-lg font-heading text-sm font-semibold capitalize transition-all",
              activeTab === tab
                ? "bg-ipl-gold/20 text-ipl-gold border border-ipl-gold/30"
                : "text-gray-500 hover:text-white bg-ipl-dark-card border border-ipl-dark-border"
            )}
          >
            {tab === "calculator" ? "Match Simulator" : "Scenario Explorer"}
          </button>
        ))}
      </div>

      {activeTab === "calculator" && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="ipl-card p-6">
            <h3 className="font-heading font-semibold text-white mb-5 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Your Team ({team.shortName}) Batting
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 font-heading uppercase mb-1.5 block">Runs Scored</label>
                <input
                  type="number"
                  value={matchRunsFor}
                  onChange={(e) => setMatchRunsFor(Number(e.target.value))}
                  className="w-full bg-ipl-dark border border-ipl-dark-border rounded-lg px-3 py-2 text-white font-mono text-sm focus:border-ipl-gold/50 outline-none"
                  min={0} max={350}
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-heading uppercase mb-1.5 block">
                  Overs Faced: <span className="text-ipl-gold font-mono">{matchOversFor}</span>
                </label>
                <input
                  type="range"
                  value={matchOversFor}
                  onChange={(e) => setMatchOversFor(Number(e.target.value))}
                  min={1} max={20} step={0.1}
                  className="w-full accent-ipl-gold"
                />
              </div>
            </div>

            <div className="my-5 border-t border-ipl-dark-border" />

            <h3 className="font-heading font-semibold text-white mb-5 flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-rose-400" />
              Opposition Batting
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 font-heading uppercase mb-1.5 block">Runs Conceded</label>
                <input
                  type="number"
                  value={matchRunsAgainst}
                  onChange={(e) => setMatchRunsAgainst(Number(e.target.value))}
                  className="w-full bg-ipl-dark border border-ipl-dark-border rounded-lg px-3 py-2 text-white font-mono text-sm focus:border-ipl-gold/50 outline-none"
                  min={0} max={350}
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-heading uppercase mb-1.5 block">
                  Overs Bowled: <span className="text-ipl-gold font-mono">{matchOversAgainst}</span>
                </label>
                <input
                  type="range"
                  value={matchOversAgainst}
                  onChange={(e) => setMatchOversAgainst(Number(e.target.value))}
                  min={1} max={20} step={0.1}
                  className="w-full accent-ipl-gold"
                />
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-4">
            <div className="ipl-card p-6">
              <h3 className="font-heading font-semibold text-white mb-4 flex items-center gap-2">
                <Target className="w-4 h-4 text-ipl-gold" />
                NRR Impact
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-ipl-dark-border">
                  <span className="text-sm text-gray-400">Match run rate (for)</span>
                  <span className="font-mono text-emerald-400">{(matchRunsFor / matchOversFor).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-ipl-dark-border">
                  <span className="text-sm text-gray-400">Match run rate (against)</span>
                  <span className="font-mono text-rose-400">{(matchRunsAgainst / matchOversAgainst).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-ipl-dark-border">
                  <span className="text-sm text-gray-400">Match NRR</span>
                  <span className={cn("font-mono font-bold", nrrColor(matchRunsFor / matchOversFor - matchRunsAgainst / matchOversAgainst))}>
                    {formatNRR(matchRunsFor / matchOversFor - matchRunsAgainst / matchOversAgainst)}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm font-semibold text-white">New Overall NRR</span>
                  <span className={cn("font-mono text-xl font-bold", nrrColor(newNRR))}>{formatNRR(newNRR)}</span>
                </div>
              </div>

              {/* NRR Delta Bar */}
              <div className="mt-5 bg-ipl-dark rounded-full h-2 overflow-hidden">
                <div
                  className={cn("h-full rounded-full transition-all duration-700", nrrDelta >= 0 ? "bg-emerald-500" : "bg-red-500")}
                  style={{ width: `${Math.min(Math.abs(nrrDelta) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-600 mt-1.5">NRR change magnitude</p>
            </div>

            {/* Target NRR Tool */}
            <div className="ipl-card p-6">
              <h3 className="font-heading font-semibold text-white mb-4 flex items-center gap-2">
                <Target className="w-4 h-4 text-purple-400" />
                Target NRR Planner
              </h3>
              <div className="mb-4">
                <label className="text-xs text-gray-500 font-heading uppercase mb-1.5 block">
                  Target NRR: <span className="text-purple-400 font-mono">{formatNRR(targetNRR)}</span>
                </label>
                <input
                  type="range"
                  value={targetNRR}
                  onChange={(e) => setTargetNRR(Number(e.target.value))}
                  min={-2} max={2} step={0.05}
                  className="w-full accent-purple-500"
                />
              </div>
              {runsNeeded !== null ? (
                <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
                  <p className="text-sm text-gray-400">To reach NRR of <span className="text-purple-400 font-mono">{formatNRR(targetNRR)}</span></p>
                  <p className="text-white font-heading font-semibold text-base mt-1">
                    Score at least <span className="text-purple-300 text-2xl font-display">{runsNeeded}</span> runs in 20 overs
                    <span className="text-gray-500 text-xs"> (if restricting opposition to 120)</span>
                  </p>
                </div>
              ) : (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                  <p className="text-sm text-red-400">Target NRR not achievable in a single match at this threshold.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === "scenarios" && (
        <div className="ipl-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-white text-lg">
              All Possible Outcomes for {team.shortName}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Info className="w-3.5 h-3.5" />
              Based on current tournament figures
            </div>
          </div>
          <div className="space-y-2">
            {scenarios.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-3 rounded-xl bg-ipl-dark hover:bg-ipl-dark-card transition-colors"
              >
                <div className="w-6 text-center text-gray-600 font-mono text-xs">{i + 1}</div>
                <div className="flex-1">
                  <p className="font-heading font-semibold text-sm text-white">{s.label}</p>
                  <p className="text-xs text-gray-500">{s.description}</p>
                </div>
                <div className="text-right">
                  <p className={cn("font-mono text-sm font-bold", nrrColor(s.nrr))}>{formatNRR(s.nrr)}</p>
                  <p className={cn("text-xs font-mono", s.delta >= 0 ? "text-emerald-500" : "text-red-500")}>
                    {s.delta >= 0 ? "▲" : "▼"} {Math.abs(s.delta).toFixed(3)}
                  </p>
                </div>
                <div
                  className="w-16 h-1.5 rounded-full overflow-hidden bg-ipl-dark-border"
                >
                  <div
                    className={cn("h-full rounded-full", s.delta >= 0 ? "bg-emerald-500" : "bg-red-500")}
                    style={{ width: `${Math.min(Math.abs(s.delta) * 150, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
