import type { HistoricalSeason } from "@/types";

export const IPL_HISTORY: HistoricalSeason[] = [
  { year: 2008, winner: "Rajasthan Royals", runnerUp: "Chennai Super Kings", finalScore: "RR won by 3 wickets", finalVenue: "DY Patil Stadium, Navi Mumbai", orangeCap: "Shaun Marsh", purpleCap: "Sohail Tanvir", mvp: "Shane Watson", totalMatches: 58, totalSixes: 412, totalFours: 1074 },
  { year: 2009, winner: "Deccan Chargers", runnerUp: "Royal Challengers Bengaluru", finalScore: "DC won by 6 runs", finalVenue: "Wanderers Stadium, Johannesburg", orangeCap: "Matthew Hayden", purpleCap: "RP Singh", mvp: "Adam Gilchrist", totalMatches: 57, totalSixes: 398, totalFours: 1031 },
  { year: 2010, winner: "Chennai Super Kings", runnerUp: "Mumbai Indians", finalScore: "CSK won by 22 runs", finalVenue: "DY Patil Stadium", orangeCap: "Sachin Tendulkar", purpleCap: "Pragyan Ojha", mvp: "Suresh Raina", totalMatches: 60, totalSixes: 421, totalFours: 1102 },
  { year: 2011, winner: "Chennai Super Kings", runnerUp: "Royal Challengers Bengaluru", finalScore: "CSK won by 58 runs", finalVenue: "MA Chidambaram Stadium", orangeCap: "Chris Gayle", purpleCap: "Lasith Malinga", mvp: "Murali Vijay", totalMatches: 73, totalSixes: 498, totalFours: 1241 },
  { year: 2012, winner: "Kolkata Knight Riders", runnerUp: "Chennai Super Kings", finalScore: "KKR won by 5 wickets", finalVenue: "MA Chidambaram Stadium", orangeCap: "Chris Gayle", purpleCap: "Morne Morkel", mvp: "Sunil Narine", totalMatches: 76, totalSixes: 512, totalFours: 1278 },
  { year: 2013, winner: "Mumbai Indians", runnerUp: "Chennai Super Kings", finalScore: "MI won by 23 runs", finalVenue: "Eden Gardens", orangeCap: "Michael Hussey", purpleCap: "Dwayne Bravo", mvp: "Kieron Pollard", totalMatches: 76, totalSixes: 502, totalFours: 1253 },
  { year: 2014, winner: "Kolkata Knight Riders", runnerUp: "Kings XI Punjab", finalScore: "KKR won by 3 wickets", finalVenue: "M. Chinnaswamy Stadium", orangeCap: "Robin Uthappa", purpleCap: "Mohit Sharma", mvp: "Robin Uthappa", totalMatches: 60, totalSixes: 478, totalFours: 1198 },
  { year: 2015, winner: "Mumbai Indians", runnerUp: "Chennai Super Kings", finalScore: "MI won by 41 runs", finalVenue: "Eden Gardens", orangeCap: "David Warner", purpleCap: "Dwayne Bravo", mvp: "Rohit Sharma", totalMatches: 59, totalSixes: 487, totalFours: 1212 },
  { year: 2016, winner: "Sunrisers Hyderabad", runnerUp: "Royal Challengers Bengaluru", finalScore: "SRH won by 8 runs", finalVenue: "Chinnaswamy Stadium", orangeCap: "Virat Kohli", purpleCap: "Bhuvneshwar Kumar", mvp: "Virat Kohli", totalMatches: 60, totalSixes: 494, totalFours: 1234 },
  { year: 2017, winner: "Mumbai Indians", runnerUp: "Rising Pune Supergiant", finalScore: "MI won by 1 run", finalVenue: "Rajiv Gandhi Intl. Stadium", orangeCap: "David Warner", purpleCap: "Bhuvneshwar Kumar", mvp: "Rohit Sharma", totalMatches: 59, totalSixes: 501, totalFours: 1223 },
  { year: 2018, winner: "Chennai Super Kings", runnerUp: "Sunrisers Hyderabad", finalScore: "CSK won by 8 wickets", finalVenue: "Wankhede Stadium", orangeCap: "Kane Williamson", purpleCap: "Andrew Tye", mvp: "Shane Watson", totalMatches: 60, totalSixes: 518, totalFours: 1267 },
  { year: 2019, winner: "Mumbai Indians", runnerUp: "Chennai Super Kings", finalScore: "MI won by 1 run", finalVenue: "Rajiv Gandhi Intl. Stadium", orangeCap: "David Warner", purpleCap: "Imran Tahir", mvp: "Jasprit Bumrah", totalMatches: 60, totalSixes: 527, totalFours: 1289 },
  { year: 2020, winner: "Mumbai Indians", runnerUp: "Delhi Capitals", finalScore: "MI won by 5 wickets", finalVenue: "Dubai Intl. Cricket Stadium", orangeCap: "KL Rahul", purpleCap: "Kagiso Rabada", mvp: "Trent Boult", totalMatches: 60, totalSixes: 493, totalFours: 1214 },
  { year: 2021, winner: "Chennai Super Kings", runnerUp: "Kolkata Knight Riders", finalScore: "CSK won by 27 runs", finalVenue: "Dubai Intl. Cricket Stadium", orangeCap: "Ruturaj Gaikwad", purpleCap: "Harshal Patel", mvp: "Faf du Plessis", totalMatches: 60, totalSixes: 512, totalFours: 1256 },
  { year: 2022, winner: "Gujarat Titans", runnerUp: "Rajasthan Royals", finalScore: "GT won by 7 wickets", finalVenue: "Narendra Modi Stadium", orangeCap: "Jos Buttler", purpleCap: "Yuzvendra Chahal", mvp: "Hardik Pandya", totalMatches: 74, totalSixes: 623, totalFours: 1498 },
  { year: 2023, winner: "Chennai Super Kings", runnerUp: "Gujarat Titans", finalScore: "CSK won by 5 wickets", finalVenue: "Narendra Modi Stadium", orangeCap: "Shubman Gill", purpleCap: "Mohammed Shami", mvp: "Ravindra Jadeja", totalMatches: 74, totalSixes: 645, totalFours: 1534 },
  { year: 2024, winner: "Kolkata Knight Riders", runnerUp: "Sunrisers Hyderabad", finalScore: "KKR won by 8 wickets", finalVenue: "MA Chidambaram Stadium", orangeCap: "Virat Kohli", purpleCap: "Harshal Patel", mvp: "Sunil Narine", totalMatches: 74, totalSixes: 698, totalFours: 1601 },
  { year: 2025, winner: "Royal Challengers Bengaluru", runnerUp: "Punjab Kings", finalScore: "RCB won by 6 runs", finalVenue: "Narendra Modi Stadium", orangeCap: "Virat Kohli", purpleCap: "Jasprit Bumrah", mvp: "Virat Kohli", totalMatches: 74, totalSixes: 712, totalFours: 1645 },
];

export const getChampionsByTeam = () => {
  const map: Record<string, number[]> = {};
  IPL_HISTORY.forEach((s) => {
    if (!map[s.winner]) map[s.winner] = [];
    map[s.winner].push(s.year);
  });
  return map;
};

export const getMostTitles = () => {
  const map = getChampionsByTeam();
  return Object.entries(map)
    .sort((a, b) => b[1].length - a[1].length)
    .map(([team, years]) => ({ team, count: years.length, years }));
};
