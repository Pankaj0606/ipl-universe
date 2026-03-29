"use client";
import { useState } from "react";
import { Trophy, TrendingUp, Info, RefreshCw } from "lucide-react";
import { IPL_TEAMS } from "@/data/teams";
import { calculateNRR } from "@/lib/cricketdata";
import { formatNRR, nrrColor, getQualificationColor, getFormColor, cn } from "@/lib/utils";
import type { MatchResult } from "@/types";

// Demo standings data — replace with live API via useStandings() hook
const STANDINGS = [
  { teamId: "mi",   p: 12, w: 9, l: 2, nr: 1, pts: 19, rf: 2180, of: 119.3, ra: 2050, oa: 120,   form: ["W","W","L","W","W"] as MatchResult[], status: "qualified" },
  { teamId: "csk",  p: 12, w: 8, l: 3, nr: 1, pts: 17, rf: 2120, of: 120,   ra: 2060, oa: 118.4, form: ["W","L","W","W","W"] as MatchResult[], status: "qualified" },
  { teamId: "rcb",  p: 12, w: 7, l: 4, nr: 1, pts: 15, rf: 2090, of: 120,   ra: 2070, oa: 119,   form: ["W","W","W","L","W"] as MatchResult[], status: "in-contention" },
  { teamId: "kkr",  p: 12, w: 7, l: 5, nr: 0, pts: 14, rf: 2060, of: 120,   ra: 2055, oa: 120,   form: ["L","W","W","W","L"] as MatchResult[], status: "in-contention" },
  { teamId: "srh",  p: 12, w: 6, l: 5, nr: 1, pts: 13, rf: 2100, of: 120,   ra: 2090, oa: 118,   form: ["W","L","W","L","W"] as MatchResult[], status: "in-contention" },
  { teamId: "rr",   p: 12, w: 5, l: 6, nr: 1, pts: 11, rf: 2010, of: 120,   ra: 2040, oa: 120,   form: ["L","W","L","W","L"] as MatchResult[], status: "in-contention" },
  { teamId: "dc",   p: 12, w: 5, l: 7, nr: 0, pts: 10, rf: 1980, of: 120,   ra: 2020, oa: 118,   form: ["L","L","W","L","W"] as MatchResult[], status: "in-contention" },
  { teamId: "pbks", p: 12, w: 4, l: 7, nr: 1, pts: 9,  rf: 1960, of: 120,   ra: 2010, oa: 120,   form: ["W","L","L","L","W"] as MatchResult[], status: "eliminated" },
  { teamId: "gt",   p: 12, w: 3, l: 8, nr: 1, pts: 7,  rf: 1900, of: 120,   ra: 2030, oa: 116,   form: ["L","L","W","L","L"] as MatchResult[], status: "eliminated" },
  { teamId: "lsg",  p: 12, w: 2, l: 9, nr: 1, pts: 5,  rf: 1840, of: 120,   ra: 2050, oa: 114,   form: ["L","L","L","W","L"] as MatchResult[], status: "eliminated" },
];

const STATUS_LABEL: Record<string, string> = {
  qualified: "Qualified",
  "in-contention": "In Contention",
  eliminated: "Eliminated",
};

export default function StandingsPage() {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const rows = STANDINGS.map((row) => ({
    ...row,
    team: IPL_TEAMS.find((t) => t.id === row.teamId)!,
    nrr: calculateNRR(row.rf, row.of, row.ra, row.oa),
  })).sort((a, b) => b.pts - a.pts || b.nrr - a.nrr);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
              <Trophy className="w-5 h-5" />
            </div>
            <h1 className="font-display text-5xl text-white">POINTS TABLE</h1>
          </div>
          <p className="text-gray-500 text-sm">IPL 2025 · Updated live every 60 seconds</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-ipl-dark-card border border-ipl-dark-border text-gray-400 text-sm hover:text-white hover:border-white/20 transition-all">
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-6">
        {Object.entries(STATUS_LABEL).map(([key, label]) => (
          <div key={key} className={cn("flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-heading", getQualificationColor(key))}>
            <div className="w-1.5 h-1.5 rounded-full bg-current" />
            {label}
          </div>
        ))}
        <div className="flex items-center gap-1.5 ml-auto text-xs text-gray-600">
          <Info className="w-3 h-3" />
          Top 4 qualify for playoffs
        </div>
      </div>

      {/* Table */}
      <div className="ipl-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-ipl-dark-border">
                <th className="text-left px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500 w-8">#</th>
                <th className="text-left px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">Team</th>
                <th className="text-center px-3 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">P</th>
                <th className="text-center px-3 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">W</th>
                <th className="text-center px-3 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">L</th>
                <th className="text-center px-3 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">NR</th>
                <th className="text-center px-3 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">NRR</th>
                <th className="text-center px-3 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">Form</th>
                <th className="text-center px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">PTS</th>
                <th className="text-center px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={row.teamId}
                  onMouseEnter={() => setHoveredRow(row.teamId)}
                  onMouseLeave={() => setHoveredRow(null)}
                  className={cn(
                    "border-b border-ipl-dark-border transition-colors",
                    hoveredRow === row.teamId ? "bg-white/3" : "",
                    idx < 4 ? "border-l-2 border-l-ipl-gold/40" : ""
                  )}
                >
                  {/* Rank */}
                  <td className="px-4 py-4">
                    <span className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center text-xs font-heading font-bold",
                      idx < 4 ? "bg-ipl-gold/20 text-ipl-gold" : "text-gray-600"
                    )}>
                      {idx + 1}
                    </span>
                  </td>

                  {/* Team */}
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-display text-white font-bold shrink-0"
                        style={{
                          backgroundColor: `${row.team.primaryColor}22`,
                          border: `2px solid ${row.team.primaryColor}55`,
                        }}
                      >
                        {row.team.shortName.slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-white font-heading font-semibold text-sm">{row.team.name}</p>
                        <p className="text-gray-600 text-xs">{row.team.city}</p>
                      </div>
                    </div>
                  </td>

                  {/* Stats */}
                  <td className="text-center px-3 py-4 text-sm text-gray-400 font-mono">{row.p}</td>
                  <td className="text-center px-3 py-4 text-sm text-emerald-400 font-mono font-semibold">{row.w}</td>
                  <td className="text-center px-3 py-4 text-sm text-red-400 font-mono font-semibold">{row.l}</td>
                  <td className="text-center px-3 py-4 text-sm text-gray-500 font-mono">{row.nr}</td>

                  {/* NRR */}
                  <td className="text-center px-3 py-4">
                    <div className="flex flex-col items-center gap-1">
                      <span className={cn("font-mono text-sm font-semibold", nrrColor(row.nrr))}>
                        {formatNRR(row.nrr)}
                      </span>
                      <div className="w-16 h-1 rounded-full bg-ipl-dark overflow-hidden">
                        <div
                          className={cn("h-full rounded-full", row.nrr >= 0 ? "bg-emerald-500" : "bg-red-500")}
                          style={{ width: `${Math.min(Math.abs(row.nrr) * 80 + 20, 100)}%`, marginLeft: row.nrr < 0 ? `${100 - Math.min(Math.abs(row.nrr) * 80 + 20, 100)}%` : "0" }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Form */}
                  <td className="px-3 py-4">
                    <div className="flex items-center justify-center gap-1">
                      {row.form.map((r, i) => (
                        <span
                          key={i}
                          className={cn("w-5 h-5 rounded-full text-xs flex items-center justify-center font-heading font-bold", getFormColor(r))}
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Points */}
                  <td className="text-center px-4 py-4">
                    <span className={cn(
                      "font-display text-2xl",
                      idx < 4 ? "text-ipl-gold" : "text-white"
                    )}>
                      {row.pts}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="text-center px-4 py-4">
                    <span className={cn("px-2.5 py-1 rounded-full text-xs font-heading border", getQualificationColor(row.status))}>
                      {STATUS_LABEL[row.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* NRR Explainer */}
      <div className="mt-6 p-4 rounded-xl bg-ipl-dark-card border border-ipl-dark-border flex gap-3">
        <TrendingUp className="w-4 h-4 text-ipl-gold shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-heading font-semibold text-white mb-1">What is Net Run Rate?</p>
          <p className="text-xs text-gray-500 leading-relaxed">
            NRR = (Total runs scored ÷ Total overs faced) − (Total runs conceded ÷ Total overs bowled).
            When teams are level on points, NRR is the tiebreaker for playoff qualification.
            Use the <a href="/nrr-calculator" className="text-ipl-gold hover:underline">NRR Calculator</a> to simulate how your team can improve their NRR.
          </p>
        </div>
      </div>
    </div>
  );
}
