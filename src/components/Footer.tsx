import Link from "next/link";
import { Trophy, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-ipl-dark-border bg-ipl-dark-card mt-20">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-ipl-gold to-yellow-600 flex items-center justify-center">
                <Trophy className="w-3.5 h-3.5 text-black" />
              </div>
              <span className="font-display text-xl text-gradient-gold">IPL UNIVERSE</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              A fan-made IPL analytics hub. Not affiliated with BCCI or IPL.
              Data sourced from CricketData.org.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-gray-300 mb-3 uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2">
              {[
                ["Points Table", "/standings"],
                ["Schedule", "/schedule"],
                ["Players", "/players"],
                ["Teams", "/teams"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-500 hover:text-ipl-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-gray-300 mb-3 uppercase tracking-wider">
              Tools
            </h4>
            <ul className="space-y-2">
              {[
                ["Venues Map", "/venues"],
                ["NRR Calculator", "/nrr-calculator"],
                ["Head-to-Head", "/head-to-head"],
                ["Hall of Fame", "/hall-of-fame"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-500 hover:text-ipl-gold transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Credits */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-gray-300 mb-3 uppercase tracking-wider">
              Built With
            </h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Next.js 15</li>
              <li>Tailwind CSS</li>
              <li>Framer Motion</li>
              <li>CricketData.org API</li>
              <li>Leaflet.js</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-ipl-dark-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © 2025 IPL Universe. Built with ❤️ for cricket fans.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-ipl-gold transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
