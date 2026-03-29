"use client";
import { useState } from "react";
import { Calendar, Zap, Clock, CheckCircle, MapPin } from "lucide-react";
import { IPL_TEAMS } from "@/data/teams";
import { IPL_VENUES } from "@/data/venues";
import { cn } from "@/lib/utils";

const MATCHES = [
  { id: "1", num: 1, date: "2025-03-22", time: "19:30", team1: "csk", team2: "rcb", venue: "chepauk", status: "completed", result: "CSK won by 13 runs", score1: "182/5", score2: "169/8" },
  { id: "2", num: 2, date: "2025-03-23", time: "15:30", team1: "mi", team2: "kkr", venue: "wankhede", status: "completed", result: "MI won by 5 wickets", score1: "202/5", score2: "201/7" },
  { id: "3", num: 3, date: "2025-03-24", time: "19:30", team1: "srh", team2: "rr", venue: "rajiv-gandhi", status: "completed", result: "RR won by 22 runs", score1: "155/8", score2: "177/4" },
  { id: "4", num: 4, date: "2025-03-25", time: "19:30", team1: "dc", team2: "gt", venue: "arun-jaitley", status: "completed", result: "DC won by 7 wickets", score1: "184/3", score2: "183/7" },
  { id: "5", num: 5, date: "2025-03-26", time: "19:30", team1: "pbks", team2: "lsg", venue: "pca-mohali", status: "completed", result: "PBKS won by 4 wickets", score1: "196/6", score2: "195/9" },
  { id: "6", num: 6, date: "2025-03-28", time: "19:30", team1: "rcb", team2: "mi", venue: "chinnaswamy", status: "live", result: "RCB 87/3 (11.2 ov)", score1: "87/3", score2: "" },
  { id: "7", num: 7, date: "2025-03-29", time: "19:30", team1: "kkr", team2: "srh", venue: "eden-gardens", status: "upcoming" },
  { id: "8", num: 8, date: "2025-03-30", time: "15:30", team1: "csk", team2: "dc", venue: "chepauk", status: "upcoming" },
  { id: "9", num: 9, date: "2025-03-30", time: "19:30", team1: "gt", team2: "rr", venue: "narendra-modi", status: "upcoming" },
  { id: "10", num: 10, date: "2025-03-31", time: "19:30", team1: "mi", team2: "pbks", venue: "wankhede", status: "upcoming" },
];

type TabType = "all" | "upcoming" | "completed" | "live";

export default function SchedulePage() {
  const [tab, setTab] = useState<TabType>("all");

  const filtered = MATCHES.filter((m) => tab === "all" || m.status === tab);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start gap-4 mb-8">
        <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display text-5xl text-white">SCHEDULE</h1>
          <p className="text-gray-500 text-sm mt-1">IPL 2025 · All {MATCHES.length} matches</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {(["all", "live", "upcoming", "completed"] as TabType[]).map((t) => {
          const count = t === "all" ? MATCHES.length : MATCHES.filter((m) => m.status === t).length;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-4 py-2 rounded-lg font-heading text-sm font-semibold capitalize flex items-center gap-1.5 transition-all",
                tab === t
                  ? "bg-ipl-gold/20 text-ipl-gold border border-ipl-gold/30"
                  : "text-gray-500 hover:text-white bg-ipl-dark-card border border-ipl-dark-border"
              )}
            >
              {t === "live" && <Zap className="w-3 h-3 animate-pulse text-red-400" />}
              {t.charAt(0).toUpperCase() + t.slice(1)}
              <span className="text-xs opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Match Cards */}
      <div className="space-y-3">
        {filtered.map((match) => {
          const t1 = IPL_TEAMS.find((t) => t.id === match.team1)!;
          const t2 = IPL_TEAMS.find((t) => t.id === match.team2)!;
          const venue = IPL_VENUES.find((v) => v.id === match.venue);

          return (
            <div
              key={match.id}
              className={cn(
                "ipl-card p-4 transition-all",
                match.status === "live" && "border-red-500/40 glow-gold"
              )}
            >
              <div className="flex items-center gap-4 flex-wrap">
                {/* Match number & date */}
                <div className="text-center w-16 shrink-0">
                  <p className="text-xs text-gray-600 font-heading">MATCH</p>
                  <p className="font-display text-2xl text-white">{match.num}</p>
                  <p className="text-xs text-gray-600">{new Date(match.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</p>
                </div>

                <div className="w-px bg-ipl-dark-border self-stretch hidden sm:block" />

                {/* Teams */}
                <div className="flex-1 flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-display" style={{ background: `${t1.primaryColor}22`, border: `1.5px solid ${t1.primaryColor}55`, color: t1.primaryColor }}>
                      {t1.shortName.slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-white text-sm">{t1.shortName}</p>
                      {match.score1 && <p className="font-mono text-xs text-gray-400">{match.score1}</p>}
                    </div>
                  </div>

                  <span className="font-display text-lg text-gray-600">vs</span>

                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-display" style={{ background: `${t2.primaryColor}22`, border: `1.5px solid ${t2.primaryColor}55`, color: t2.primaryColor }}>
                      {t2.shortName.slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-white text-sm">{t2.shortName}</p>
                      {match.score2 && <p className="font-mono text-xs text-gray-400">{match.score2}</p>}
                    </div>
                  </div>
                </div>

                {/* Venue + Time */}
                <div className="text-right shrink-0">
                  {venue && (
                    <p className="text-xs text-gray-600 flex items-center gap-1 justify-end">
                      <MapPin className="w-3 h-3" />
                      {venue.shortName}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 flex items-center gap-1 justify-end mt-0.5">
                    <Clock className="w-3 h-3" />
                    {match.time} IST
                  </p>
                </div>

                {/* Status Badge */}
                <div className="shrink-0">
                  {match.status === "live" && (
                    <span className="px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-heading flex items-center gap-1">
                      <Zap className="w-2.5 h-2.5 animate-pulse" /> LIVE
                    </span>
                  )}
                  {match.status === "completed" && (
                    <div className="text-right">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-heading flex items-center gap-1">
                        <CheckCircle className="w-2.5 h-2.5" /> Done
                      </span>
                      {match.result && (
                        <p className="text-xs text-gray-500 mt-1 max-w-36 text-right">{match.result}</p>
                      )}
                    </div>
                  )}
                  {match.status === "upcoming" && (
                    <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-heading">
                      Upcoming
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
