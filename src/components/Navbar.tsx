"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Trophy, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/standings", label: "Points Table" },
  { href: "/schedule", label: "Schedule" },
  { href: "/players", label: "Players" },
  { href: "/teams", label: "Teams" },
  { href: "/venues", label: "Venues Map" },
  { href: "/nrr-calculator", label: "NRR Calculator" },
  { href: "/head-to-head", label: "Head-to-Head" },
  { href: "/auction", label: "Auction" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-ipl-dark/90 backdrop-blur-md border-b border-ipl-dark-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ipl-gold to-yellow-600 flex items-center justify-center">
              <Trophy className="w-4 h-4 text-black" />
            </div>
            <span className="font-display text-2xl text-gradient-gold tracking-wide">
              IPL UNIVERSE
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-heading font-medium transition-all",
                  pathname === link.href
                    ? "bg-ipl-gold/20 text-ipl-gold border border-ipl-gold/30"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Live Badge + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/schedule"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-heading font-semibold"
            >
              <Zap className="w-3 h-3 animate-pulse" />
              LIVE
            </Link>
            <button
              className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-ipl-dark-border bg-ipl-dark-card">
          <div className="px-4 py-3 grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-heading font-medium transition-all",
                  pathname === link.href
                    ? "bg-ipl-gold/20 text-ipl-gold"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
