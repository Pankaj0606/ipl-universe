"use client";

import { useRef, useEffect, useState } from "react";
import type { Venue, IPLTeam } from "@/types";

interface VenueMapProps {
  venues: Venue[];
  teams: IPLTeam[];
}

export default function VenueMap({ venues, teams }: VenueMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    if (mapRef.current) return;

    const init = async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");

      // @ts-ignore
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      });

      if (!containerRef.current) return;
      if ((containerRef.current as any)._leaflet_id) return;

      const map = L.map(containerRef.current, {
        center: [22.5, 80.5],
        zoom: 5,
        scrollWheelZoom: false,
      });
      mapRef.current = map;

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; OSM &copy; CARTO',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);

      venues.forEach((venue) => {
        const homeTeam = teams.find((t) => t.id === venue.homeTeam);
        const color = homeTeam?.primaryColor ?? "#D4AF37";

        const icon = L.divIcon({
          className: "",
          html: `<div style="width:34px;height:34px;border-radius:50%;background:${color}22;border:2.5px solid ${color};display:flex;align-items:center;justify-content:center;box-shadow:0 0 14px ${color}55;cursor:pointer;"><div style="width:9px;height:9px;border-radius:50%;background:${color}"></div></div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          popupAnchor: [0, -18],
        });

        const popupHtml = `<div style="background:#13131A;border:1px solid #2A2A38;border-radius:12px;padding:14px;min-width:230px;font-family:sans-serif;color:#fff;">
          <div style="border-bottom:1px solid #2A2A38;padding-bottom:10px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <p style="font-weight:700;font-size:14px;margin:0 0 2px;">${venue.name}</p>
              <p style="font-size:11px;color:#6b7280;margin:0;">${venue.city}, ${venue.state}</p>
            </div>
            ${homeTeam ? `<div style="background:${homeTeam.primaryColor}22;border:1.5px solid ${homeTeam.primaryColor}55;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;color:${homeTeam.primaryColor};flex-shrink:0;">${homeTeam.shortName.slice(0, 2)}</div>` : ""}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:10px;">
            <div style="background:#0A0A0F;border-radius:7px;padding:7px;"><p style="font-size:9px;color:#6b7280;margin:0 0 2px;text-transform:uppercase;">Capacity</p><p style="font-size:14px;font-weight:700;color:#fff;margin:0;">${venue.capacity.toLocaleString()}</p></div>
            <div style="background:#0A0A0F;border-radius:7px;padding:7px;"><p style="font-size:9px;color:#6b7280;margin:0 0 2px;text-transform:uppercase;">IPL Matches</p><p style="font-size:14px;font-weight:700;color:#fff;margin:0;">${venue.stats.totalMatches}</p></div>
            <div style="background:#0A0A0F;border-radius:7px;padding:7px;"><p style="font-size:9px;color:#6b7280;margin:0 0 2px;text-transform:uppercase;">Avg 1st Inn</p><p style="font-size:14px;font-weight:700;color:#fff;margin:0;">${venue.stats.avgFirstInningsScore}</p></div>
            <div style="background:#0A0A0F;border-radius:7px;padding:7px;"><p style="font-size:9px;color:#6b7280;margin:0 0 2px;text-transform:uppercase;">Avg 2nd Inn</p><p style="font-size:14px;font-weight:700;color:#fff;margin:0;">${venue.stats.avgSecondInningsScore}</p></div>
          </div>
          <div style="display:flex;gap:7px;font-size:11px;margin-bottom:8px;">
            <div style="flex:1;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.2);border-radius:7px;padding:5px 8px;color:#34d399;">Bat 1st: ${venue.stats.battingFirst}W</div>
            <div style="flex:1;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);border-radius:7px;padding:5px 8px;color:#f87171;">Field 1st: ${venue.stats.fieldingFirst}W</div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:10px;color:#6b7280;">
            <span>Highest: <b style="color:#D4AF37;">${venue.stats.highestScore}</b></span>
            <span>Lowest: <b style="color:#9ca3af;">${venue.stats.lowestScore}</b></span>
            <span>Est. ${venue.established}</span>
          </div>
        </div>`;

        L.marker([venue.latitude, venue.longitude], { icon })
          .addTo(map)
          .bindPopup(L.popup({ maxWidth: 280, className: "ipl-leaflet-popup" }).setContent(popupHtml));
      });

      setReady(true);
    };

    init().catch(console.error);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative w-full h-full">
      <style>{`
        .ipl-leaflet-popup .leaflet-popup-content-wrapper{background:transparent!important;border:none!important;box-shadow:none!important;padding:0!important;}
        .ipl-leaflet-popup .leaflet-popup-content{margin:0!important;}
        .ipl-leaflet-popup .leaflet-popup-tip-container{display:none;}
        .leaflet-container{background:#050505;}
      `}</style>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
      {ready && (
        <div className="absolute bottom-4 left-4 z-[1000] bg-[#13131A]/90 backdrop-blur p-3 rounded-xl border border-[#2A2A38] hidden md:block">
          <p className="text-[10px] font-heading uppercase tracking-widest text-gray-500 mb-2">IPL Venues</p>
          <div className="space-y-1">
            {venues.map((v) => {
              const t = teams.find((tm) => tm.id === v.homeTeam);
              return (
                <div key={v.id} className="flex items-center gap-2 text-[11px] text-gray-300">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: t?.primaryColor ?? "#D4AF37" }} />
                  {v.shortName}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
