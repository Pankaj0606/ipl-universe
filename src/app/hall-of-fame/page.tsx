"use client";
import { useState } from "react";
import { Trophy, Star, Zap, ChevronLeft, ChevronRight } from "lucide-react";
import { IPL_HISTORY, getMostTitles } from "@/data/historical";
import { IPL_TEAMS } from "@/data/teams";
import { cn } from "@/lib/utils";

const TEAM_COLORS: Record<string, string> = {
  "Mumbai Indians": "#004BA0",
  "Chennai Super Kings": "#FFCB05",
  "Royal Challengers Bengaluru": "#D4211C",
  "Kolkata Knight Riders": "#2E0854",
  "Sunrisers Hyderabad": "#FF822A",
  "Delhi Capitals": "#0078BC",
  "Rajasthan Royals": "#EA1A85",
  "Gujarat Titans": "#1C1C1C",
  "Deccan Chargers": "#6B46C1",
  "Rising Pune Supergiant": "#820C87",
};

export default function HallOfFamePage() {
  const [selectedYear, setSelectedYear] = useState(2025);
  const champions = getMostTitles();
  const season = IPL_HISTORY.find((s) => s.year === selectedYear)!;
  const winColor = TEAM_COLORS[season.winner] ?? "#D4AF37";

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start gap-4 mb-10">
        <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
          <Trophy className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display text-5xl text-white">HALL OF FAME</h1>
          <p className="text-gray-500 text-sm mt-1">Every IPL season from 2008 to 2025</p>
        </div>
      </div>

      {/* Timeline scroller */}
      <div className="ipl-card p-4 mb-8 overflow-x-auto timeline-track">
        <div className="flex gap-2 min-w-max">
          {IPL_HISTORY.map((s) => {
            const color = TEAM_COLORS[s.winner] ?? "#D4AF37";
            return (
              <button
                key={s.year}
                onClick={() => setSelectedYear(s.year)}
                className={cn(
                  "flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border transition-all min-w-16",
                  selectedYear === s.year
                    ? "border-ipl-gold/60 bg-ipl-gold/10"
                    : "border-ipl-dark-border hover:border-white/20 bg-ipl-dark"
                )}
              >
                <span className="font-display text-xl text-white">{s.year}</span>
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-xs text-gray-600 font-heading" style={{ fontSize: "9px" }}>
                  {s.winner.split(" ").map((w) => w[0]).join("").replace(/[^A-Z]/g, "").slice(0, 3)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Season Detail */}
      <div
        className="ipl-card p-6 md:p-8 mb-10"
        style={{ borderTop: `4px solid ${winColor}` }}
      >
        <div className="flex flex-col md:flex-row gap-6">
          {/* Champion */}
          <div className="flex-1">
            <p className="text-xs font-heading uppercase tracking-widest text-gray-500 mb-2">
              {selectedYear} Champions
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-1" style={{ color: winColor }}>
              {season.winner}
            </h2>
            <p className="text-gray-400 text-sm mb-4">{season.finalScore}</p>
            <p className="text-gray-600 text-xs font-heading">
              Final at {season.finalVenue}
            </p>
            <div className="mt-4 py-3 px-4 rounded-xl bg-white/5 border border-white/5">
              <p className="text-xs text-gray-500 font-heading">Runner Up</p>
              <p className="text-white font-heading font-semibold text-sm">{season.runnerUp}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="w-px bg-ipl-dark-border hidden md:block" />

          {/* Caps + MVP */}
          <div className="flex-1 grid grid-cols-1 gap-4">
            {[
              { icon: "🟠", label: "Orange Cap (Most Runs)", value: season.orangeCap, color: "#FF822A" },
              { icon: "🟣", label: "Purple Cap (Most Wickets)", value: season.purpleCap, color: "#7C3AED" },
              { icon: "⭐", label: "Most Valuable Player", value: season.mvp, color: "#D4AF37" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 p-3 rounded-xl bg-ipl-dark border border-ipl-dark-border"
              >
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-xs text-gray-500 font-heading">{item.label}</p>
                  <p className="font-heading font-semibold text-sm" style={{ color: item.color }}>
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Tournament Stats */}
          <div className="flex-1 grid grid-cols-2 gap-3">
            {[
              { label: "Matches", value: season.totalMatches },
              { label: "Sixes", value: season.totalSixes.toLocaleString() },
              { label: "Fours", value: season.totalFours.toLocaleString() },
              { label: "Season", value: `IPL ${selectedYear - 2007}` },
            ].map((s) => (
              <div key={s.label} className="bg-ipl-dark rounded-xl p-3 text-center">
                <p className="text-xs text-gray-600 font-heading uppercase">{s.label}</p>
                <p className="font-display text-2xl text-ipl-gold">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* All-Time Champions */}
      <h2 className="font-display text-3xl text-white mb-5">ALL-TIME CHAMPIONS</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {champions.map((entry, idx) => {
          const color = TEAM_COLORS[entry.team] ?? "#6b7280";
          return (
            <div
              key={entry.team}
              className="ipl-card p-5"
              style={{ borderLeft: `3px solid ${color}` }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gray-500 font-heading mb-1">#{idx + 1}</p>
                  <p className="font-heading font-bold text-white text-sm">{entry.team}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {entry.years.map((y) => (
                      <button
                        key={y}
                        onClick={() => setSelectedYear(y)}
                        className="text-xs px-2 py-0.5 rounded-full font-mono hover:text-ipl-gold transition-colors"
                        style={{
                          background: `${color}22`,
                          color: color,
                          border: `1px solid ${color}44`,
                        }}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-4xl" style={{ color }}>
                    {entry.count}
                  </div>
                  <p className="text-xs text-gray-600 font-heading">{entry.count === 1 ? "title" : "titles"}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Records Section */}
      <h2 className="font-display text-3xl text-white mb-5">ALL-TIME RECORDS</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: "🏏", label: "Most Runs", player: "Virat Kohli", value: "8,004", team: "RCB" },
          { icon: "🎯", label: "Most Wickets", player: "Yuzvendra Chahal", value: "205", team: "RR" },
          { icon: "💥", label: "Most Sixes", player: "Chris Gayle", value: "357", team: "RCB" },
          { icon: "🏆", label: "Most Titles", player: "Rohit Sharma", value: "6", team: "MI" },
        ].map((r) => (
          <div key={r.label} className="ipl-card p-5 text-center">
            <span className="text-3xl">{r.icon}</span>
            <p className="text-xs font-heading uppercase tracking-wider text-gray-500 mt-2 mb-1">{r.label}</p>
            <p className="font-display text-3xl text-ipl-gold">{r.value}</p>
            <p className="font-heading font-semibold text-white text-sm mt-1">{r.player}</p>
            <p className="text-xs text-gray-600">{r.team}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
