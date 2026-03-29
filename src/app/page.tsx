import Link from "next/link";
import { Trophy, Map, Users, Calculator, ChevronRight, TrendingUp, Star, Zap } from "lucide-react";
import { IPL_HISTORY } from "@/data/historical";
import { IPL_TEAMS } from "@/data/teams";

const latestSeason = IPL_HISTORY[IPL_HISTORY.length - 1];

const FEATURES = [
  {
    icon: Trophy,
    title: "Live Points Table",
    desc: "Real-time standings with NRR, form guide, and playoff qualification tracker.",
    href: "/standings",
    color: "from-amber-500/20 to-amber-600/5 border-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Map,
    title: "Interactive Venue Map",
    desc: "Explore all IPL grounds on an India map. Click a venue to see match history, win rates, and records.",
    href: "/venues",
    color: "from-teal-500/20 to-teal-600/5 border-teal-500/20",
    iconColor: "text-teal-400",
  },
  {
    icon: Users,
    title: "Player Cards",
    desc: "Flip-card profiles for every IPL player — batting, bowling stats, auction price & more.",
    href: "/players",
    color: "from-purple-500/20 to-purple-600/5 border-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Calculator,
    title: "NRR Calculator",
    desc: "Calculate exactly what margin your team needs to qualify. Run scenario simulations.",
    href: "/nrr-calculator",
    color: "from-rose-500/20 to-rose-600/5 border-rose-500/20",
    iconColor: "text-rose-400",
  },
  {
    icon: TrendingUp,
    title: "Head-to-Head",
    desc: "Compare any two teams — win ratios, historical encounters, key player matchups.",
    href: "/head-to-head",
    color: "from-blue-500/20 to-blue-600/5 border-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: Star,
    title: "Hall of Fame",
    desc: "Every IPL season from 2008–2025. Orange Cap, Purple Cap, finals, records.",
    href: "/hall-of-fame",
    color: "from-green-500/20 to-green-600/5 border-green-500/20",
    iconColor: "text-green-400",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 pt-20 pb-16">
        {/* Background pitch graphic */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-ipl-gold/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-ipl-gold/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-ipl-gold/8" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ipl-gold/30 to-transparent" />
        </div>

        <div className="relative z-10 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ipl-gold/10 border border-ipl-gold/30 text-ipl-gold text-sm font-heading mb-6">
            <Zap className="w-3.5 h-3.5 animate-pulse" />
            IPL 2025 Season Live
          </div>

          <h1 className="font-display text-7xl md:text-9xl leading-none mb-4">
            <span className="text-gradient-gold">IPL</span>
            <br />
            <span className="text-white">UNIVERSE</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-8 font-body leading-relaxed">
            The ultimate cricket analytics hub — live scores, points table,
            venue map, player cards, and NRR scenarios, all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/standings"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ipl-gold text-black font-heading font-semibold text-base hover:bg-ipl-gold-light transition-colors"
            >
              <Trophy className="w-4 h-4" />
              View Points Table
            </Link>
            <Link
              href="/venues"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-heading font-medium text-base hover:bg-white/10 transition-colors"
            >
              <Map className="w-4 h-4" />
              Explore Venues
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2025 Champion Banner ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 mb-16">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-red-950/60 via-red-900/40 to-red-950/60 border border-red-500/30 p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-red-300 text-sm font-heading uppercase tracking-widest mb-1">
                🏆 IPL 2025 Champions
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-white">
                Royal Challengers Bengaluru
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                {latestSeason.finalScore} · {latestSeason.finalVenue}
              </p>
            </div>
            <div className="flex gap-6 text-center">
              <div>
                <p className="text-xs text-gray-500 font-heading uppercase">Orange Cap</p>
                <p className="text-white font-heading font-semibold text-sm mt-1">{latestSeason.orangeCap}</p>
              </div>
              <div className="w-px bg-red-500/20" />
              <div>
                <p className="text-xs text-gray-500 font-heading uppercase">Purple Cap</p>
                <p className="text-white font-heading font-semibold text-sm mt-1">{latestSeason.purpleCap}</p>
              </div>
              <div className="w-px bg-red-500/20" />
              <div>
                <p className="text-xs text-gray-500 font-heading uppercase">MVP</p>
                <p className="text-white font-heading font-semibold text-sm mt-1">{latestSeason.mvp}</p>
              </div>
            </div>
            <Link
              href="/hall-of-fame"
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 border border-red-500/30 text-red-300 text-sm font-heading hover:bg-red-500/30 transition-colors"
            >
              Full History <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Feature Grid ─────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="text-center mb-10">
          <h2 className="font-display text-5xl text-white mb-2">EXPLORE FEATURES</h2>
          <p className="text-gray-500 font-body">Everything you need to follow IPL like a pro</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className={`group ipl-card bg-gradient-to-br p-6 ${f.color}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2.5 rounded-xl bg-white/5 ${f.iconColor} group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-semibold text-white text-base mb-1 group-hover:text-ipl-gold transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
              <div className={`mt-4 text-xs font-heading uppercase tracking-wider ${f.iconColor} flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity`}>
                Explore <ChevronRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── All Teams ─────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-4xl text-white">IPL 2025 TEAMS</h2>
          <Link href="/teams" className="text-ipl-gold text-sm font-heading hover:underline flex items-center gap-1">
            All Teams <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {IPL_TEAMS.map((team) => (
            <Link
              key={team.id}
              href={`/teams/${team.id}`}
              className="ipl-card p-4 flex flex-col items-center gap-2 text-center group"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-display text-white"
                style={{ backgroundColor: `${team.primaryColor}33`, border: `2px solid ${team.primaryColor}66` }}
              >
                {team.shortName.slice(0, 2)}
              </div>
              <div>
                <p className="font-heading font-semibold text-xs text-white group-hover:text-ipl-gold transition-colors">
                  {team.shortName}
                </p>
                <p className="text-xs text-gray-600">{team.city}</p>
              </div>
              {team.titlesWon.length > 0 && (
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: Math.min(team.titlesWon.length, 5) }).map((_, i) => (
                    <Trophy key={i} className="w-2.5 h-2.5 text-ipl-gold" />
                  ))}
                  {team.titlesWon.length > 5 && (
                    <span className="text-xs text-ipl-gold">+{team.titlesWon.length - 5}</span>
                  )}
                </div>
              )}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
