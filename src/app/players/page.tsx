"use client";
import { useState, useMemo } from "react";
import { Users, Search, SlidersHorizontal } from "lucide-react";
import { IPL_TEAMS } from "@/data/teams";
import { cn } from "@/lib/utils";
import type { Player } from "@/types";

// Sample player data — in production, fetched via /api/cricketdata/players
const SAMPLE_PLAYERS: Player[] = [
  { id: "1", name: "Virat Kohli", shortName: "V. Kohli", team: "rcb", role: "Batsman", nationality: "India", age: 36, image: "", isCapped: true, auctionPrice: 21, jerseyNumber: 18, battingStats: { matches: 252, innings: 244, runs: 8004, highScore: 113, average: 37.21, strikeRate: 130.41, fifties: 54, hundreds: 8, fours: 669, sixes: 253, notOuts: 29 }, bowlingStats: { matches: 252, innings: 10, wickets: 4, economy: 8.8, average: 166.5, strikeRate: 113.5, bestBowling: "1/13", fourWickets: 0, fiveWickets: 0, maidens: 0 } },
  { id: "2", name: "Rohit Sharma", shortName: "R. Sharma", team: "mi", role: "Batsman", nationality: "India", age: 37, image: "", isCapped: true, auctionPrice: 16, jerseyNumber: 45, battingStats: { matches: 248, innings: 236, runs: 6628, highScore: 109, average: 29.59, strikeRate: 130.44, fifties: 42, hundreds: 2, fours: 685, sixes: 267, notOuts: 12 }, bowlingStats: { matches: 248, innings: 14, wickets: 15, economy: 7.8, average: 39.2, strikeRate: 30.1, bestBowling: "2/11", fourWickets: 0, fiveWickets: 0, maidens: 0 } },
  { id: "3", name: "Jasprit Bumrah", shortName: "J. Bumrah", team: "mi", role: "Bowler", nationality: "India", age: 30, image: "", isCapped: true, auctionPrice: 18, jerseyNumber: 93, battingStats: { matches: 140, innings: 15, runs: 55, highScore: 10, average: 5.5, strikeRate: 80.9, fifties: 0, hundreds: 0, fours: 4, sixes: 2, notOuts: 8 }, bowlingStats: { matches: 140, innings: 138, wickets: 172, economy: 7.39, average: 22.37, strikeRate: 18.1, bestBowling: "5/10", fourWickets: 4, fiveWickets: 1, maidens: 0 } },
  { id: "4", name: "MS Dhoni", shortName: "MS Dhoni", team: "csk", role: "Wicket-Keeper", nationality: "India", age: 43, image: "", isCapped: true, auctionPrice: 4, jerseyNumber: 7, battingStats: { matches: 264, innings: 216, runs: 5252, highScore: 84, average: 39.49, strikeRate: 135.92, fifties: 24, hundreds: 0, fours: 380, sixes: 241, notOuts: 83 }, bowlingStats: { matches: 264, innings: 0, wickets: 0, economy: 0, average: 0, strikeRate: 0, bestBowling: "-", fourWickets: 0, fiveWickets: 0, maidens: 0 } },
  { id: "5", name: "KL Rahul", shortName: "KL Rahul", team: "lsg", role: "Wicket-Keeper", nationality: "India", age: 32, image: "", isCapped: true, auctionPrice: 18, jerseyNumber: 1, battingStats: { matches: 132, innings: 128, runs: 4683, highScore: 132, average: 47.78, strikeRate: 136.0, fifties: 38, hundreds: 5, fours: 462, sixes: 195, notOuts: 31 }, bowlingStats: { matches: 132, innings: 0, wickets: 0, economy: 0, average: 0, strikeRate: 0, bestBowling: "-", fourWickets: 0, fiveWickets: 0, maidens: 0 } },
  { id: "6", name: "Hardik Pandya", shortName: "H. Pandya", team: "mi", role: "All-Rounder", nationality: "India", age: 31, image: "", isCapped: true, auctionPrice: 15, jerseyNumber: 33, battingStats: { matches: 133, innings: 108, runs: 2723, highScore: 91, average: 30.59, strikeRate: 147.34, fifties: 12, hundreds: 0, fours: 245, sixes: 188, notOuts: 24 }, bowlingStats: { matches: 133, innings: 104, wickets: 103, economy: 8.83, average: 30.15, strikeRate: 20.5, bestBowling: "3/20", fourWickets: 0, fiveWickets: 0, maidens: 0 } },
  { id: "7", name: "Sunil Narine", shortName: "S. Narine", team: "kkr", role: "All-Rounder", nationality: "West Indies", age: 36, image: "", isCapped: true, auctionPrice: 12, jerseyNumber: 11, battingStats: { matches: 175, innings: 95, runs: 1370, highScore: 85, average: 16.93, strikeRate: 154.12, fifties: 5, hundreds: 0, fours: 152, sixes: 83, notOuts: 16 }, bowlingStats: { matches: 175, innings: 165, wickets: 183, economy: 6.67, average: 24.97, strikeRate: 22.5, bestBowling: "5/19", fourWickets: 6, fiveWickets: 1, maidens: 3 } },
  { id: "8", name: "Pat Cummins", shortName: "P. Cummins", team: "srh", role: "Bowler", nationality: "Australia", age: 31, image: "", isCapped: true, auctionPrice: 20.5, jerseyNumber: 30, battingStats: { matches: 55, innings: 34, runs: 429, highScore: 56, average: 16.5, strikeRate: 152.9, fifties: 1, hundreds: 0, fours: 37, sixes: 33, notOuts: 8 }, bowlingStats: { matches: 55, innings: 53, wickets: 51, economy: 8.51, average: 29.82, strikeRate: 21.0, bestBowling: "4/34", fourWickets: 1, fiveWickets: 0, maidens: 0 } },
  { id: "9", name: "Shubman Gill", shortName: "S. Gill", team: "gt", role: "Batsman", nationality: "India", age: 25, image: "", isCapped: true, auctionPrice: 12.5, jerseyNumber: 77, battingStats: { matches: 85, innings: 84, runs: 2938, highScore: 129, average: 35.57, strikeRate: 136.64, fifties: 21, hundreds: 3, fours: 298, sixes: 137, notOuts: 1 }, bowlingStats: { matches: 85, innings: 0, wickets: 0, economy: 0, average: 0, strikeRate: 0, bestBowling: "-", fourWickets: 0, fiveWickets: 0, maidens: 0 } },
  { id: "10", name: "Yuzvendra Chahal", shortName: "Y. Chahal", team: "rr", role: "Bowler", nationality: "India", age: 34, image: "", isCapped: true, auctionPrice: 18, jerseyNumber: 3, battingStats: { matches: 148, innings: 28, runs: 34, highScore: 8, average: 2.43, strikeRate: 68.0, fifties: 0, hundreds: 0, fours: 1, sixes: 0, notOuts: 14 }, bowlingStats: { matches: 148, innings: 147, wickets: 205, economy: 7.59, average: 21.0, strikeRate: 16.6, bestBowling: "5/40", fourWickets: 8, fiveWickets: 1, maidens: 0 } },
  { id: "11", name: "Sanju Samson", shortName: "S. Samson", team: "rr", role: "Wicket-Keeper", nationality: "India", age: 30, image: "", isCapped: true, auctionPrice: 14, jerseyNumber: 9, battingStats: { matches: 148, innings: 138, runs: 4040, highScore: 119, average: 30.98, strikeRate: 140.48, fifties: 28, hundreds: 4, fours: 380, sixes: 214, notOuts: 7 }, bowlingStats: { matches: 148, innings: 0, wickets: 0, economy: 0, average: 0, strikeRate: 0, bestBowling: "-", fourWickets: 0, fiveWickets: 0, maidens: 0 } },
  { id: "12", name: "Rashid Khan", shortName: "R. Khan", team: "gt", role: "Bowler", nationality: "Afghanistan", age: 26, image: "", isCapped: true, auctionPrice: 18, jerseyNumber: 19, battingStats: { matches: 115, innings: 62, runs: 427, highScore: 40, average: 10.17, strikeRate: 154.36, fifties: 0, hundreds: 0, fours: 31, sixes: 34, notOuts: 20 }, bowlingStats: { matches: 115, innings: 112, wickets: 139, economy: 6.33, average: 20.52, strikeRate: 19.5, bestBowling: "4/24", fourWickets: 3, fiveWickets: 0, maidens: 1 } },
];

const ROLES = ["All", "Batsman", "Bowler", "All-Rounder", "Wicket-Keeper"] as const;

function PlayerCard({ player }: { player: Player }) {
  const [flipped, setFlipped] = useState(false);
  const team = IPL_TEAMS.find((t) => t.id === player.team)!;
  const initials = player.name.split(" ").map((n) => n[0]).join("").slice(0, 2);

  const roleColor: Record<string, string> = {
    Batsman: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    Bowler: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    "All-Rounder": "text-amber-400 bg-amber-500/10 border-amber-500/20",
    "Wicket-Keeper": "text-purple-400 bg-purple-500/10 border-purple-500/20",
  };

  return (
    <div
      className="flip-card h-72 cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div className={cn("flip-card-inner", flipped && "flipped")}>
        {/* Front */}
        <div
          className="flip-card-front ipl-card flex flex-col items-center justify-center p-5 gap-3"
          style={{ borderTop: `3px solid ${team.primaryColor}` }}
        >
          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-display"
            style={{
              background: `${team.primaryColor}22`,
              border: `3px solid ${team.primaryColor}55`,
              color: team.primaryColor,
            }}
          >
            {initials}
          </div>

          <div className="text-center">
            <p className="font-heading font-bold text-white text-base leading-tight">{player.name}</p>
            <p className="text-gray-500 text-xs mt-0.5">{team.shortName} · #{player.jerseyNumber}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className={cn("text-xs px-2 py-0.5 rounded-full border font-heading", roleColor[player.role] ?? "text-gray-400 bg-gray-500/10 border-gray-500/20")}>
              {player.role}
            </span>
            <span className="text-xs text-gray-600 font-heading">{player.nationality}</span>
          </div>

          {player.auctionPrice && (
            <div className="text-ipl-gold text-xs font-mono font-semibold">
              ₹{player.auctionPrice} Cr
            </div>
          )}

          <p className="text-xs text-gray-600 mt-auto">Click to see stats →</p>
        </div>

        {/* Back */}
        <div className="flip-card-back ipl-card p-4" style={{ borderTop: `3px solid ${team.primaryColor}` }}>
          <div className="flex items-center justify-between mb-3">
            <p className="font-heading font-bold text-white text-sm">{player.shortName}</p>
            <span className="text-xs text-gray-500 font-heading">{player.role}</span>
          </div>

          {/* Batting Stats */}
          <div className="mb-3">
            <p className="text-xs font-heading uppercase tracking-wider text-gray-600 mb-1.5">Batting</p>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: "Runs", val: player.battingStats.runs.toLocaleString() },
                { label: "Avg", val: player.battingStats.average.toFixed(1) },
                { label: "SR", val: player.battingStats.strikeRate.toFixed(1) },
                { label: "50s", val: player.battingStats.fifties },
                { label: "100s", val: player.battingStats.hundreds },
                { label: "6s", val: player.battingStats.sixes },
              ].map((s) => (
                <div key={s.label} className="bg-ipl-dark rounded-lg p-1.5 text-center">
                  <p className="text-xs text-gray-600 font-heading">{s.label}</p>
                  <p className="text-white font-mono text-xs font-semibold">{s.val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bowling Stats (if bowler/all-rounder) */}
          {player.bowlingStats.wickets > 0 && (
            <div>
              <p className="text-xs font-heading uppercase tracking-wider text-gray-600 mb-1.5">Bowling</p>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { label: "Wkts", val: player.bowlingStats.wickets },
                  { label: "Eco", val: player.bowlingStats.economy.toFixed(2) },
                  { label: "Best", val: player.bowlingStats.bestBowling },
                ].map((s) => (
                  <div key={s.label} className="bg-ipl-dark rounded-lg p-1.5 text-center">
                    <p className="text-xs text-gray-600 font-heading">{s.label}</p>
                    <p className="text-white font-mono text-xs font-semibold">{s.val}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="text-xs text-gray-600 mt-2 text-center">{player.battingStats.matches} matches</p>
        </div>
      </div>
    </div>
  );
}

export default function PlayersPage() {
  const [search, setSearch] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("all");
  const [selectedRole, setSelectedRole] = useState<typeof ROLES[number]>("All");
  const [sortBy, setSortBy] = useState<"runs" | "wickets" | "matches">("runs");

  const filtered = useMemo(() => {
    return SAMPLE_PLAYERS
      .filter((p) => {
        if (selectedTeam !== "all" && p.team !== selectedTeam) return false;
        if (selectedRole !== "All" && p.role !== selectedRole) return false;
        if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "runs") return b.battingStats.runs - a.battingStats.runs;
        if (sortBy === "wickets") return b.bowlingStats.wickets - a.bowlingStats.wickets;
        return b.battingStats.matches - a.battingStats.matches;
      });
  }, [search, selectedTeam, selectedRole, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start gap-4 mb-8">
        <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display text-5xl text-white">PLAYERS</h1>
          <p className="text-gray-500 text-sm mt-1">Click any card to flip and see detailed stats</p>
        </div>
      </div>

      {/* Filters */}
      <div className="ipl-card p-4 mb-8 flex flex-wrap gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search player..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-ipl-dark border border-ipl-dark-border rounded-lg text-sm text-white placeholder-gray-600 focus:border-ipl-gold/40 outline-none"
          />
        </div>

        {/* Team Filter */}
        <select
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="px-3 py-2 bg-ipl-dark border border-ipl-dark-border rounded-lg text-sm text-white focus:border-ipl-gold/40 outline-none"
        >
          <option value="all">All Teams</option>
          {IPL_TEAMS.map((t) => (
            <option key={t.id} value={t.id}>{t.shortName}</option>
          ))}
        </select>

        {/* Role Filter */}
        <div className="flex gap-1.5">
          {ROLES.map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={cn(
                "px-3 py-2 rounded-lg text-xs font-heading transition-all",
                selectedRole === role
                  ? "bg-ipl-gold/20 text-ipl-gold border border-ipl-gold/30"
                  : "text-gray-500 border border-ipl-dark-border hover:text-white"
              )}
            >
              {role}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-gray-500" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="px-3 py-2 bg-ipl-dark border border-ipl-dark-border rounded-lg text-xs text-gray-400 focus:border-ipl-gold/40 outline-none"
          >
            <option value="runs">Sort: Runs</option>
            <option value="wickets">Sort: Wickets</option>
            <option value="matches">Sort: Matches</option>
          </select>
        </div>
      </div>

      {/* Count */}
      <p className="text-gray-500 text-sm mb-5 font-heading">
        Showing <span className="text-white font-semibold">{filtered.length}</span> players
      </p>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filtered.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-600">
          <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-heading">No players found</p>
        </div>
      )}
    </div>
  );
}
