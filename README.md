# 🏏 IPL Universe

A full-stack IPL cricket analytics hub built with **Next.js 15**, **Tailwind CSS**, **Framer Motion**, **Recharts**, and the **CricketData.org API**.

> Live scores · Points table with NRR · Interactive India venue map · Player flip-cards · NRR Calculator · Head-to-Head · Hall of Fame (2008–2025)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📊 **Points Table** | Live standings with NRR bars, form streaks, and playoff qualification status |
| 🗺️ **Venue Map** | Interactive Leaflet map of India — click any ground to see stats & match history |
| 🃏 **Player Cards** | Flip-card design with batting/bowling stats, filterable by team/role/nationality |
| ⚡ **NRR Calculator** | Simulate match outcomes, plan target NRR, view all qualification scenarios |
| ⚔️ **Head-to-Head** | All-time record between any two teams with win charts and last 5 encounters |
| 🏆 **Hall of Fame** | Every IPL season 2008→2025 with champions, caps, MVPs, and records |
| 📅 **Schedule** | Full match schedule with live/upcoming/completed filters |
| 🛡️ **Teams** | All 10 franchise cards with squad info, captain, and title history |

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/ipl-universe.git
cd ipl-universe
npm install
```

### 2. Set Up API Key

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
CRICKETDATA_API_KEY=your_api_key_here
IPL_SERIES_ID=your_ipl_series_id
```

**Get your free API key:** https://cricketdata.org/ (100 requests/day on free tier)

**Find the IPL series ID:**
```bash
# After adding your API key, run this in your browser or Postman:
# https://api.cricapi.com/v1/series?apikey=YOUR_KEY&search=Indian+Premier+League+2025
# Copy the `id` field from the IPL 2025 result
```

### 3. Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🗂️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home page
│   ├── standings/          # Points table
│   ├── players/            # Player cards with flip animation
│   ├── venues/             # Interactive India map
│   ├── teams/              # Team profiles
│   ├── schedule/           # Match schedule
│   ├── nrr-calculator/     # NRR simulator
│   ├── head-to-head/       # Team comparison
│   ├── hall-of-fame/       # Season history 2008-2025
│   └── api/cricketdata/    # API proxy routes
│       ├── standings/      # Series points table
│       ├── live/           # Live match scores
│       └── players/        # Player search
├── components/
│   ├── layout/             # Navbar, Footer
│   └── venues/             # Leaflet map component
├── data/
│   ├── teams.ts            # All 10 IPL teams
│   ├── venues.ts           # 10 IPL grounds with geodata
│   └── historical.ts       # IPL history 2008-2025
├── hooks/
│   └── useCricketData.ts   # SWR hooks for live data
├── lib/
│   ├── cricketdata.ts      # CricketData.org API client + NRR math
│   └── utils.ts            # cn(), formatNRR(), helpers
└── types/
    └── index.ts            # All TypeScript interfaces
```

---

## 🧮 NRR Calculator

The NRR Calculator lets fans:
- Input match scores to see projected NRR change
- Set a target NRR and get the exact runs needed
- Explore all win-by-runs and win-by-wickets scenarios ranked by NRR impact

**Formula:**
```
NRR = (Total Runs Scored / Total Overs Faced) − (Total Runs Conceded / Total Overs Bowled)
```

---

## 🗺️ Venue Map Setup

The map uses **Leaflet.js** with **OpenStreetMap** tiles (no API key needed). All 10 IPL venues are pre-loaded with:
- GPS coordinates
- Capacity, average scores
- Bat-first vs field-first win statistics
- Historical highest/lowest scores

---

## 📡 API Data Flow

```
CricketData.org API
        ↓
/api/cricketdata/* (Next.js Route Handlers — server-side, hides API key)
        ↓
useSWR hooks (client-side, auto-refresh every 30–60s)
        ↓
React components
```

Historical match data (2008–2024) uses the bundled TypeScript datasets — no API calls needed. Live 2025 data comes from CricketData.org.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 15 | Framework (App Router, ISR, API Routes) |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Recharts | Data visualization |
| Leaflet.js | Interactive maps |
| SWR | Data fetching & caching |
| Zustand | Global state |
| CricketData.org | Live IPL data |

---

## 🚢 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# CRICKETDATA_API_KEY=...
# IPL_SERIES_ID=...
```

---

## 📝 License

MIT — built with ❤️ for cricket fans. Not affiliated with BCCI or IPL.
