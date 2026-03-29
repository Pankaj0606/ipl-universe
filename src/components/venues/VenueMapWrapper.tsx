"use client";

import dynamic from "next/dynamic";
import type { Venue, IPLTeam } from "@/types";

// Must be inside a Client Component for ssr:false to work with Next.js App Router
const Map = dynamic(() => import("./VenueMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-[#0d1117] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-4 border-ipl-gold border-t-transparent rounded-full animate-spin" />
        <p className="text-ipl-gold font-heading text-sm animate-pulse">
          Loading Stadium Map...
        </p>
      </div>
    </div>
  ),
});

interface Props {
  venues: Venue[];
  teams: IPLTeam[];
}

export default function VenueMapWrapper({ venues, teams }: Props) {
  return <Map venues={venues} teams={teams} />;
}
