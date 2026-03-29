"use client";
import { useState, useMemo } from "react";
import { DollarSign, TrendingUp, Filter, ChevronDown, ChevronUp } from "lucide-react";
import { IPL_TEAMS } from "@/data/teams";
import { cn } from "@/lib/utils";
import {
  ScatterChart, Scatter, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell, ZAxis, Legend,
} from "recharts";

// IPL 2026 mega auction top purchases (illustrative)
const AUCTION_DATA = [
  { player: "Rishabh Pant",       team: "lsg", role: "Wicket-Keeper", base: 2,    sold: 27,   nationality: "India" },
  { player: "Shreyas Iyer",       team: "pbks", role: "Batsman",      base: 2,    sold: 26.75, nationality: "India" },
  { player: "Mitchell Starc",     team: "kkr",  role: "Bowler",       base: 2,    sold: 24.75, nationality: "Australia" },
  { player: "Heinrich Klaasen",   team: "srh",  role: "Wicket-Keeper",base: 2,    sold: 23,   nationality: "South Africa" },
  { player: "Virat Kohli",        team: "rcb",  role: "Batsman",      base: 2,    sold: 21,   nationality: "India" },
  { player: "Pat Cummins",        team: "srh",  role: "Bowler",       base: 2,    sold: 20.5, nationality: "Australia" },
  { player: "Jasprit Bumrah",     team: "mi",   role: "Bowler",       base: 2,    sold: 18,   nationality: "India" },
  { player: "Yuzvendra Chahal",   team: "rr",   role: "Bowler",       base: 2,    sold: 18,   nationality: "India" },
  { player: "Mohammed Siraj",     team: "rcb",  role: "Bowler",       base: 2,    sold: 13,   nationality: "India" },
  { player: "KL Rahul",           team: "dc",   role: "Wicket-Keeper",base: 2,    sold: 14,   nationality: "India" },
  { player: "Rohit Sharma",       team: "mi",   role: "Batsman",      base: 2,    sold: 16,   nationality: "India" },
  { player: "Hardik Pandya",      team: "mi",   role: "All-Rounder",  base: 2,    sold: 15,   nationality: "India" },
  { player: "Ravindra Jadeja",    team: "csk",  role: "All-Rounder",  base: 2,    sold: 16,   nationality: "India" },
  { player: "Andre Russell",      team: "kkr",  role: "All-Rounder",  base: 2,    sold: 12,   nationality: "West Indies" },
  { player: "Jos Buttler",        team: "rr",   role: "Batsman",      base: 2,    sold: 15,   nationality: "England" },
  { player: "Glenn Maxwell",      team: "rcb",  role: "All-Rounder",  base: 2,    sold: 14,   nationality: "Australia" },
  { player: "Rashid Khan",        team: "gt",   role: "Bowler",       base: 2,    sold: 18,   nationality: "Afghanistan" },
  { player: "Sunil Narine",       team: "kkr",  role: "All-Rounder",  base: 2,    sold: 6,    nationality: "West Indies" },
  { player: "Travis Head",        team: "srh",  role: "Batsman",      base: 2,    sold: 6.8,  nationality: "Australia" },
  { player: "Axar Patel",         team: "dc",   role: "All-Rounder",  base: 2,    sold: 16.5, nationality: "India" },
  { player: "Nicholas Pooran",    team: "lsg",  role: "Batsman",      base: 2,    sold: 21,   nationality: "West Indies" },
  { player: "Shubman Gill",       team: "gt",   role: "Batsman",      base: 2,    sold: 12.5, nationality: "India" },
  { player: "Ruturaj Gaikwad",    team: "csk",  role: "Batsman",      base: 2,    sold: 6,    nationality: "India" },
  { player: "Abhishek Sharma",    team: "srh",  role: "All-Rounder",  base: 2,    sold: 14,   nationality: "India" },
  { player: "Tim David",          team: "mi",   role: "Batsman",      base: 1,    sold: 8.25, nationality: "Singapore" },
  { player: "Jake Fraser-McGurk", team: "dc",   role: "Batsman",      base: 1,    sold: 9,    nationality: "Australia" },
  { player: "Arshdeep Singh",     team: "pbks", role: "Bowler",       base: 2,    sold: 18,   nationality: "India" },
  { player: "Kuldeep Yadav",      team: "dc",   role: "Bowler",       base: 2,    sold: 13.25, nationality: "India" },
  { player: "Rajat Patidar",      team: "rcb",  role: "Batsman",      base: 2,    sold: 11,   nationality: "India" },
  { player: "Suryakumar Yadav",   team: "mi",   role: "Batsman",      base: 2,    sold: 8,    nationality: "India" },
];

type SortKey = "sold" | "player" | "team" | "role";

const ROLE_COLORS: Record<string, string> = {
  Batsman: "#10b981",
  Bowler: "#f43f5e",
  "All-Rounder": "#f59e0b",
  "Wicket-Keeper": "#a855f7",
};

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  if (!d) return null;
  const team = IPL_TEAMS.find((t) => t.id === d.team);
  return (
    <div className="bg-ipl-dark-card border border-ipl-dark-border rounded-xl p-3 text-xs shadow-xl">
      <p className="font-heading font-bold text-white text-sm mb-1">{d.player}</p>
      <p className="font-heading mb-0.5" style={{ color: team?.primaryColor }}>{team?.shortName} · {d.role}</p>
      <p className="text-gray-400">{d.nationality}</p>
      <div className="mt-2 pt-2 border-t border-ipl-dark-border flex gap-4">
        <div>
          <p className="text-gray-600 uppercase" style={{ fontSize: "9px" }}>Base</p>
          <p className="text-gray-300 font-mono font-semibold">₹{d.base}Cr</p>
        </div>
        <div>
          <p className="text-gray-600 uppercase" style={{ fontSize: "9px" }}>Sold For</p>
          <p className="text-ipl-gold font-mono font-bold">₹{d.sold}Cr</p>
        </div>
        <div>
          <p className="text-gray-600 uppercase" style={{ fontSize: "9px" }}>Multiple</p>
          <p className="text-emerald-400 font-mono font-bold">{(d.sold / d.base).toFixed(1)}x</p>
        </div>
      </div>
    </div>
  );
}

export default function AuctionPage() {
  const [filterTeam, setFilterTeam] = useState("all");
  const [filterRole, setFilterRole] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("sold");
  const [sortAsc, setSortAsc] = useState(false);
  const [view, setView] = useState<"table" | "chart">("table");

  const filtered = useMemo(() => {
    return AUCTION_DATA
      .filter((p) => filterTeam === "all" || p.team === filterTeam)
      .filter((p) => filterRole === "All" || p.role === filterRole)
      .sort((a, b) => {
        let diff = 0;
        if (sortKey === "sold") diff = a.sold - b.sold;
        else if (sortKey === "player") diff = a.player.localeCompare(b.player);
        else if (sortKey === "team") diff = a.team.localeCompare(b.team);
        else if (sortKey === "role") diff = a.role.localeCompare(b.role);
        return sortAsc ? diff : -diff;
      });
  }, [filterTeam, filterRole, sortKey, sortAsc]);

  const totalSpend = useMemo(() =>
    AUCTION_DATA.filter((p) => filterTeam === "all" || p.team === filterTeam)
      .reduce((sum, p) => sum + p.sold, 0), [filterTeam]);

  const teamSpends = useMemo(() => {
    const map: Record<string, number> = {};
    AUCTION_DATA.forEach((p) => {
      map[p.team] = (map[p.team] ?? 0) + p.sold;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, []);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  }

  const SortIcon = ({ k }: { k: SortKey }) =>
    sortKey === k
      ? sortAsc ? <ChevronUp className="w-3 h-3 inline ml-0.5" /> : <ChevronDown className="w-3 h-3 inline ml-0.5" />
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start gap-4 mb-8">
        <div className="p-2.5 rounded-xl bg-ipl-gold/20 text-ipl-gold">
          <DollarSign className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display text-5xl text-white">AUCTION TRACKER</h1>
          <p className="text-gray-500 text-sm mt-1">IPL 2026 · Top auction purchases · ₹ Crore</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Players Tracked", value: AUCTION_DATA.length },
          { label: "Total Spend", value: `₹${AUCTION_DATA.reduce((s, p) => s + p.sold, 0).toFixed(1)}Cr` },
          { label: "Highest Bid", value: `₹${Math.max(...AUCTION_DATA.map(p => p.sold))}Cr` },
          { label: "Avg Price", value: `₹${(AUCTION_DATA.reduce((s, p) => s + p.sold, 0) / AUCTION_DATA.length).toFixed(1)}Cr` },
        ].map((s) => (
          <div key={s.label} className="ipl-card p-4 text-center">
            <p className="text-xs font-heading uppercase tracking-wider text-gray-500 mb-1">{s.label}</p>
            <p className="font-display text-2xl text-ipl-gold">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Team spend bar chart */}
      <div className="ipl-card p-5 mb-8">
        <h2 className="font-heading font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-ipl-gold" /> Team-wise Spend (tracked players)
        </h2>
        <div className="space-y-2.5">
          {teamSpends.map(([teamId, spend]) => {
            const team = IPL_TEAMS.find((t) => t.id === teamId);
            const pct = (spend / teamSpends[0][1]) * 100;
            return (
              <div key={teamId} className="flex items-center gap-3">
                <div className="w-10 text-xs font-heading font-bold text-right shrink-0" style={{ color: team?.primaryColor }}>{team?.shortName}</div>
                <div className="flex-1 bg-ipl-dark rounded-full h-5 overflow-hidden">
                  <div
                    className="h-full rounded-full flex items-center justify-end pr-2 transition-all duration-700"
                    style={{ width: `${pct}%`, background: `${team?.primaryColor}cc` }}
                  >
                    <span className="text-xs font-mono font-bold text-white" style={{ fontSize: "10px" }}>
                      ₹{spend.toFixed(1)}Cr
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters + View Toggle */}
      <div className="flex flex-wrap gap-3 mb-5 items-center">
        <div className="flex items-center gap-1.5 text-gray-500 text-xs font-heading">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </div>
        <select
          value={filterTeam}
          onChange={(e) => setFilterTeam(e.target.value)}
          className="px-3 py-2 bg-ipl-dark-card border border-ipl-dark-border rounded-lg text-sm text-white font-heading focus:border-ipl-gold/40 outline-none"
        >
          <option value="all">All Teams</option>
          {IPL_TEAMS.map((t) => <option key={t.id} value={t.id}>{t.shortName}</option>)}
        </select>
        <div className="flex gap-1.5">
          {["All", "Batsman", "Bowler", "All-Rounder", "Wicket-Keeper"].map((role) => (
            <button
              key={role}
              onClick={() => setFilterRole(role)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-heading transition-all border",
                filterRole === role
                  ? "bg-ipl-gold/20 text-ipl-gold border-ipl-gold/30"
                  : "text-gray-500 border-ipl-dark-border hover:text-white"
              )}
            >{role}</button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          {(["table", "chart"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-heading capitalize border transition-all",
                view === v
                  ? "bg-ipl-gold/20 text-ipl-gold border-ipl-gold/30"
                  : "text-gray-500 border-ipl-dark-border hover:text-white"
              )}
            >{v}</button>
          ))}
        </div>
      </div>

      {view === "table" ? (
        <div className="ipl-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-ipl-dark-border">
                  <th className="text-left px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500 w-8">#</th>
                  <th className="text-left px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500 cursor-pointer hover:text-white" onClick={() => toggleSort("player")}>
                    Player <SortIcon k="player" />
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500 cursor-pointer hover:text-white" onClick={() => toggleSort("team")}>
                    Team <SortIcon k="team" />
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500 cursor-pointer hover:text-white" onClick={() => toggleSort("role")}>
                    Role <SortIcon k="role" />
                  </th>
                  <th className="text-center px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">Base</th>
                  <th className="text-center px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500 cursor-pointer hover:text-white" onClick={() => toggleSort("sold")}>
                    Sold <SortIcon k="sold" />
                  </th>
                  <th className="text-center px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">Multiple</th>
                  <th className="text-right px-4 py-3 text-xs font-heading uppercase tracking-wider text-gray-500">Value Bar</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => {
                  const team = IPL_TEAMS.find((t) => t.id === p.team)!;
                  const multiple = (p.sold / p.base).toFixed(1);
                  const maxSold = Math.max(...AUCTION_DATA.map(x => x.sold));
                  return (
                    <tr key={p.player} className="border-b border-ipl-dark-border hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3 text-xs text-gray-600 font-mono">{i + 1}</td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-heading font-semibold text-white text-sm">{p.player}</p>
                          <p className="text-xs text-gray-600">{p.nationality}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-display shrink-0"
                            style={{ background: `${team.primaryColor}22`, border: `1px solid ${team.primaryColor}44`, color: team.primaryColor }}>
                            {team.shortName.slice(0, 2)}
                          </div>
                          <span className="text-xs font-heading text-gray-300">{team.shortName}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs px-2 py-0.5 rounded-full border font-heading"
                          style={{ color: ROLE_COLORS[p.role], background: `${ROLE_COLORS[p.role]}18`, borderColor: `${ROLE_COLORS[p.role]}33` }}>
                          {p.role}
                        </span>
                      </td>
                      <td className="text-center px-4 py-3 text-sm text-gray-500 font-mono">₹{p.base}Cr</td>
                      <td className="text-center px-4 py-3">
                        <span className="text-ipl-gold font-mono font-bold text-sm">₹{p.sold}Cr</span>
                      </td>
                      <td className="text-center px-4 py-3">
                        <span className={cn("font-mono text-xs font-semibold",
                          Number(multiple) > 10 ? "text-emerald-400" : Number(multiple) > 5 ? "text-amber-400" : "text-gray-400")}>
                          {multiple}x
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-24 h-1.5 rounded-full bg-ipl-dark overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${(p.sold / maxSold) * 100}%`, background: team.primaryColor }} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="ipl-card p-5">
          <p className="text-xs text-gray-500 font-heading mb-4">
            Bubble size = auction price · X axis = price rank · Y axis = sold price (₹ Cr) · Color = team
          </p>
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 0 }}>
              <XAxis dataKey="index" name="Rank" hide />
              <YAxis dataKey="sold" name="Price" unit="Cr" tick={{ fontSize: 11, fill: "#6b7280" }} stroke="#2A2A38" />
              <ZAxis dataKey="sold" range={[40, 400]} />
              <Tooltip content={<CustomTooltip />} />
              <Scatter
                data={filtered.map((p, i) => ({ ...p, index: i + 1 }))}
                isAnimationActive
              >
                {filtered.map((p, i) => {
                  const team = IPL_TEAMS.find((t) => t.id === p.team);
                  return <Cell key={i} fill={team?.primaryColor ?? "#D4AF37"} fillOpacity={0.85} />;
                })}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          {/* Role legend */}
          <div className="flex flex-wrap gap-3 mt-3 justify-center">
            {Object.entries(ROLE_COLORS).map(([role, color]) => (
              <div key={role} className="flex items-center gap-1.5 text-xs text-gray-400 font-heading">
                <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                {role}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
