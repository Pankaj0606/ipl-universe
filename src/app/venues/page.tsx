import { MapPin } from "lucide-react";
import { IPL_VENUES } from "@/data/venues";
import { IPL_TEAMS } from "@/data/teams";
import VenueMapWrapper from "@/components/venues/VenueMapWrapper";

export const metadata = {
  title: "IPL Venues Map | IPL Universe",
  description: "Explore all IPL cricket grounds on an interactive India map",
};

export default function VenuesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start gap-4 mb-8">
        <div className="p-2.5 rounded-xl bg-teal-500/20 text-teal-400">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-display text-5xl text-white">VENUES MAP</h1>
          <p className="text-gray-500 text-sm mt-1">
            {IPL_VENUES.length} IPL grounds across India — click a marker to explore match history
          </p>
        </div>
      </div>

      {/* Map - We call the Wrapper which handles the dynamic loading */}
      <div className="ipl-card overflow-hidden mb-8" style={{ height: "580px" }}>
        <VenueMapWrapper venues={IPL_VENUES} teams={IPL_TEAMS} />
      </div>

      {/* Venue Cards Grid */}
      <h2 className="font-display text-3xl text-white mb-5">ALL VENUES</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {IPL_VENUES.map((venue) => {
          const homeTeam = IPL_TEAMS.find((t) => t.id === venue.homeTeam);
          return (
            <div key={venue.id} className="ipl-card p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-heading font-semibold text-white text-sm leading-tight">{venue.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {venue.city}, {venue.state}
                  </p>
                </div>
                {homeTeam && (
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-display text-white shrink-0"
                    style={{ backgroundColor: `${homeTeam.primaryColor}33`, border: `1.5px solid ${homeTeam.primaryColor}66` }}
                  >
                    {homeTeam.shortName.slice(0, 2)}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                {[
                  { label: "Capacity", value: venue.capacity.toLocaleString() },
                  { label: "Matches", value: venue.stats.totalMatches },
                  { label: "Avg 1st Inn", value: venue.stats.avgFirstInningsScore },
                  { label: "Avg 2nd Inn", value: venue.stats.avgSecondInningsScore },
                ].map((s) => (
                  <div key={s.label} className="bg-ipl-dark rounded-lg p-2.5">
                    <p className="text-xs text-gray-600 font-heading">{s.label}</p>
                    <p className="text-white font-mono text-sm font-semibold mt-0.5">{s.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">Est. {venue.established}</span>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-heading">Bat 1st: {venue.stats.battingFirst}W</span>
                  <span className="text-rose-400 font-heading">Field 1st: {venue.stats.fieldingFirst}W</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}