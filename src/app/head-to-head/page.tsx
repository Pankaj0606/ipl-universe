"use client";
import { useState, useMemo } from "react";
import { TrendingUp, Swords, RefreshCw } from "lucide-react";
import { IPL_TEAMS } from "@/data/teams";
import { cn } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

// Sample H2H data
const H2H_DATA: Record<string, Record<string, { wins: number; encounters: number; avgMargin: number; lastFive: ("A" | "B" | "N")[] }>> = {
  mi: {
    csk: { wins: 22, encounters: 36, avgMargin: 14, lastFive: ["A", "B", "A", "A", "B"] },
    rcb: { wins: 19, encounters: 32, avgMargin: 18, lastFive: ["A", "A", "B", "A", "A"] },
    kkr: { wins: 17, encounters: 30, avgMargin: 12, lastFive: ["A", "B", "A", "B", "A"] },
    srh: { wins: 14, encounters: 25, avgMargin: 11, lastFive: ["B", "A", "B", "A", "A"] },
  },
  csk: {
    mi: { wins: 14, encounters: 36, avgMargin: 12, lastFive: ["B", "A", "B", "B", "A"] },
    rcb: { wins: 21, encounters: 33, avgMargin: 20, lastFive: ["A", "B", "A", "A", "A"] },
    kkr: { wins: 18, encounters: 31, avgMargin: 15, lastFive: ["A", "A", "B", "A", "A"] },
    srh: { wins: 16, encounters: 28, avgMargin: 18, lastFive: ["A", "A", "A", "B", "A"] },
  },
};

function getH2HRecord(teamA: string, teamB: string) {
  const base = H2H_DATA[teamA]?.[teamB] ?? { wins: 12, encounters: 22, avgMargin: 14, lastFive: ["A","B","A","B","A"] as const };
  return {
    teamA: base.wins,
    teamB: base.encounters - base.wins,
    encounters: base.encounters,
    avgMargin: base.avgMargin,
    lastFive: base.lastFive,
  };
}

export default function HeadToHeadPage() {
  const [teamA, setTeamA] = useState("mi");
  const [teamB, setTeamB] = useState("csk");

  const h2h = useMemo(() => getH2HRecord(teamA, teamB), [teamA, teamB]);
  const tA = IPL_TEAMS.find((t) => t.id === teamA)!;
  const tB = IPL_TEAMS.find((t) => t.id === teamB)!;

  const winPctA = ((h2h.teamA / h2h.encounters) * 100).toFixed(0);
  const winPctB = ((h2h.teamB / h2h.encounters) * 100).toFixed(0);

  const barData = [
    { name: "Wins", A: h2h.teamA, B: h2h.teamB },
    { name: "Win %", A: parseInt(winPctA), B: parseInt(winPctB) },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start gap-4 mb-10">
        <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400">
          <Swords className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display text-5xl text-white">HEAD-TO-HEAD</h1>
          <p className="text-gray-500 text-sm mt-1">All-time record between any two IPL teams</p>
        </div>
      </div>

      {/* Team Selectors */}
      <div className="flex items-center gap-4 mb-8 flex-wrap">
        <select
          value={teamA}
          onChange={(e) => setTeamA(e.target.value)}
          className="flex-1 min-w-36 px-4 py-3 bg-ipl-dark-card border border-ipl-dark-border rounded-xl text-white font-heading text-sm focus:border-ipl-gold/40 outline-none"
        >
          {IPL_TEAMS.filter((t) => t.id !== teamB).map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>

        <div className="flex flex-col items-center gap-1">
          <div className="font-display text-3xl text-ipl-gold">VS</div>
          <button
            onClick={() => { const tmp = teamA; setTeamA(teamB); setTeamB(tmp); }}
            className="p-1.5 rounded-lg bg-white/5 text-gray-500 hover:text-white hover:bg-white/10 transition-all"
            title="Swap teams"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        <select
          value={teamB}
          onChange={(e) => setTeamB(e.target.value)}
          className="flex-1 min-w-36 px-4 py-3 bg-ipl-dark-card border border-ipl-dark-border rounded-xl text-white font-heading text-sm focus:border-ipl-gold/40 outline-none"
        >
          {IPL_TEAMS.filter((t) => t.id !== teamA).map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      {/* Battle Banner */}
      <div className="ipl-card p-6 mb-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-0 top-0 bottom-0 w-1/2 opacity-5" style={{ background: tA.primaryColor }} />
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-5" style={{ background: tB.primaryColor }} />
        </div>

        <div className="relative flex items-center justify-between gap-6">
          {/* Team A */}
          <div className="flex-1 text-center">
            <div
              className="w-16 h-16 rounded-full mx-auto mb-2 flex items-center justify-center text-2xl font-display"
              style={{ background: `${tA.primaryColor}22`, border: `3px solid ${tA.primaryColor}66`, color: tA.primaryColor }}
            >
              {tA.shortName.slice(0, 2)}
            </div>
            <p className="font-heading font-bold text-white">{tA.shortName}</p>
            <p className="font-display text-5xl mt-2" style={{ color: tA.primaryColor }}>{h2h.teamA}</p>
            <p className="text-xs text-gray-500 font-heading mt-1">Wins ({winPctA}%)</p>
          </div>

          {/* Center */}
          <div className="text-center shrink-0">
            <p className="font-display text-6xl text-gray-700">VS</p>
            <div className="mt-2 px-3 py-1.5 rounded-lg bg-ipl-dark border border-ipl-dark-border">
              <p className="font-mono text-2xl text-white font-bold">{h2h.encounters}</p>
              <p className="text-xs text-gray-600 font-heading">Matches</p>
            </div>
          </div>

          {/* Team B */}
          <div className="flex-1 text-center">
            <div
              className="w-16 h-16 rounded-full mx-auto mb-2 flex items-center justify-center text-2xl font-display"
              style={{ background: `${tB.primaryColor}22`, border: `3px solid ${tB.primaryColor}66`, color: tB.primaryColor }}
            >
              {tB.shortName.slice(0, 2)}
            </div>
            <p className="font-heading font-bold text-white">{tB.shortName}</p>
            <p className="font-display text-5xl mt-2" style={{ color: tB.primaryColor }}>{h2h.teamB}</p>
            <p className="text-xs text-gray-500 font-heading mt-1">Wins ({winPctB}%)</p>
          </div>
        </div>

        {/* Win bar */}
        <div className="mt-6 h-3 rounded-full overflow-hidden flex">
          <div
            className="h-full transition-all duration-700"
            style={{ width: `${winPctA}%`, background: tA.primaryColor }}
          />
          <div
            className="h-full transition-all duration-700"
            style={{ width: `${winPctB}%`, background: tB.primaryColor }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs font-heading" style={{ color: tA.primaryColor }}>{tA.shortName} {winPctA}%</span>
          <span className="text-xs font-heading" style={{ color: tB.primaryColor }}>{winPctB}% {tB.shortName}</span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Matches", value: h2h.encounters },
          { label: `${tA.shortName} Wins`, value: h2h.teamA, color: tA.primaryColor },
          { label: `${tB.shortName} Wins`, value: h2h.teamB, color: tB.primaryColor },
          { label: "Avg Win Margin", value: `${h2h.avgMargin} runs` },
        ].map((s) => (
          <div key={s.label} className="ipl-card p-4 text-center">
            <p className="text-xs font-heading uppercase tracking-wider text-gray-500 mb-1">{s.label}</p>
            <p className="font-display text-3xl" style={{ color: s.color ?? "#fff" }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Last 5 Encounters */}
      <div className="ipl-card p-5 mb-6">
        <h3 className="font-heading font-semibold text-white mb-4">Last 5 Encounters</h3>
        <div className="flex items-center gap-3">
          {h2h.lastFive.map((result, i) => {
            const color = result === "A" ? tA.primaryColor : result === "B" ? tB.primaryColor : "#6b7280";
            const label = result === "A" ? tA.shortName : result === "B" ? tB.shortName : "NR";
            return (
              <div
                key={i}
                className="flex-1 flex flex-col items-center gap-1.5 p-3 rounded-xl"
                style={{ background: `${color}15`, border: `1px solid ${color}33` }}
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-display" style={{ background: `${color}33`, color }}>
                  {label}
                </div>
                <p className="text-xs text-gray-500 font-heading">Match {h2h.encounters - 4 + i}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bar Chart */}
      <div className="ipl-card p-5">
        <h3 className="font-heading font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-ipl-gold" />
          Head-to-Head Comparison
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={barData} barGap={8}>
            <XAxis dataKey="name" stroke="#4b5563" tick={{ fontSize: 12, fill: "#9ca3af", fontFamily: "Barlow Condensed" }} />
            <YAxis stroke="#4b5563" tick={{ fontSize: 11, fill: "#6b7280" }} />
            <Tooltip
              contentStyle={{ background: "#13131A", border: "1px solid #2A2A38", borderRadius: "8px", fontSize: "12px" }}
              labelStyle={{ color: "#fff" }}
            />
            <Bar dataKey="A" name={tA.shortName} radius={[4, 4, 0, 0]} fill={tA.primaryColor} />
            <Bar dataKey="B" name={tB.shortName} radius={[4, 4, 0, 0]} fill={tB.primaryColor} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
