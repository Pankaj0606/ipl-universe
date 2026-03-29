import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Combines Tailwind classes safely
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Formatting for NRR
export function formatNRR(nrr: number): string {
  return (nrr >= 0 ? "+" : "") + nrr.toFixed(3);
}

// Colors for NRR values
export function nrrColor(nrr: number): string {
  if (nrr > 0.5) return "text-emerald-400";
  if (nrr > 0) return "text-emerald-500/80";
  if (nrr < -0.5) return "text-rose-500";
  return "text-rose-400";
}

// Colors for Team Status
export function getQualificationColor(status: string) {
  switch (status) {
    case "qualified": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    case "eliminated": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
    case "in-contention": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    default: return "bg-gray-500/10 text-gray-400 border-gray-500/20";
  }
}

// Colors for Form (W, L, N)
export function getFormColor(result: string) {
  switch (result) {
    case "W": return "bg-emerald-500 text-white";
    case "L": return "bg-rose-500 text-white";
    case "N": 
    case "NR": return "bg-gray-500 text-white";
    default: return "bg-gray-700 text-white";
  }
}