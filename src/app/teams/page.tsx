import Link from "next/link";
import { Shield, Trophy, MapPin, Users } from "lucide-react";
import { IPL_TEAMS } from "@/data/teams";

export const metadata = {
  title: "IPL Teams 2025 | IPL Universe",
};

export default function TeamsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-start gap-4 mb-10">
        <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
          <Shield className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display text-5xl text-white">IPL TEAMS</h1>
          <p className="text-gray-500 text-sm mt-1">{IPL_TEAMS.length} franchises competing in IPL 2025</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {IPL_TEAMS.map((team) => (
          <Link
            key={team.id}
            href={`/teams/${team.id}`}
            className="ipl-card p-5 group overflow-hidden relative"
          >
            {/* Background color blob */}
            <div
              className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 translate-x-8 -translate-y-8 group-hover:opacity-20 transition-opacity"
              style={{ background: team.primaryColor }}
            />

            {/* Team Identity */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-display shrink-0"
                style={{
                  background: `${team.primaryColor}22`,
                  border: `2px solid ${team.primaryColor}55`,
                  color: team.primaryColor,
                }}
              >
                {team.shortName.slice(0, 2)}
              </div>
              <div>
                <p className="font-heading font-bold text-white leading-tight">{team.name}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3" />
                  {team.city}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-ipl-dark rounded-lg p-2.5">
                <p className="text-xs text-gray-600 font-heading">Captain</p>
                <p className="text-white text-xs font-semibold mt-0.5 truncate">{team.captain}</p>
              </div>
              <div className="bg-ipl-dark rounded-lg p-2.5">
                <p className="text-xs text-gray-600 font-heading">Coach</p>
                <p className="text-white text-xs font-semibold mt-0.5 truncate">{team.coach}</p>
              </div>
            </div>

            {/* Titles */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {team.titlesWon.length > 0 ? (
                  <>
                    {Array.from({ length: Math.min(team.titlesWon.length, 5) }).map((_, i) => (
                      <Trophy key={i} className="w-3.5 h-3.5 text-ipl-gold" />
                    ))}
                    {team.titlesWon.length > 5 && (
                      <span className="text-xs text-ipl-gold font-mono">+{team.titlesWon.length - 5}</span>
                    )}
                    <span className="text-xs text-gray-500 font-heading ml-1">
                      {team.titlesWon.length} title{team.titlesWon.length !== 1 ? "s" : ""}
                    </span>
                  </>
                ) : (
                  <span className="text-xs text-gray-600 font-heading">No titles yet</span>
                )}
              </div>
              <span className="text-xs text-gray-700 font-heading">Est. {team.founded}</span>
            </div>

            {/* Home Ground */}
            <div className="mt-3 pt-3 border-t border-ipl-dark-border">
              <p className="text-xs text-gray-600 flex items-center gap-1">
                <Users className="w-3 h-3" />
                {team.homeGround}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
