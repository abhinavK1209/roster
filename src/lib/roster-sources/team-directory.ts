import type { Conference, TeamSeed } from "./types";

const divisions: Record<string, [Conference, string]> = {
  atl: ["Eastern", "Southeast"], bos: ["Eastern", "Atlantic"], bkn: ["Eastern", "Atlantic"],
  cha: ["Eastern", "Southeast"], chi: ["Eastern", "Central"], cle: ["Eastern", "Central"],
  dal: ["Western", "Southwest"], den: ["Western", "Northwest"], det: ["Eastern", "Central"],
  gs: ["Western", "Pacific"], hou: ["Western", "Southwest"], ind: ["Eastern", "Central"],
  lac: ["Western", "Pacific"], lal: ["Western", "Pacific"], mem: ["Western", "Southwest"],
  mia: ["Eastern", "Southeast"], mil: ["Eastern", "Central"], min: ["Western", "Northwest"],
  no: ["Western", "Southwest"], ny: ["Eastern", "Atlantic"], okc: ["Western", "Northwest"],
  orl: ["Eastern", "Southeast"], phi: ["Eastern", "Atlantic"], phx: ["Western", "Pacific"],
  por: ["Western", "Northwest"], sac: ["Western", "Pacific"], sa: ["Western", "Southwest"],
  tor: ["Eastern", "Atlantic"], utah: ["Western", "Northwest"], wsh: ["Eastern", "Southeast"]
};

const teams = [
  ["atl", "Atlanta", "Hawks", "ATL", "atlanta-hawks"], ["bos", "Boston", "Celtics", "BOS", "boston-celtics"],
  ["bkn", "Brooklyn", "Nets", "BKN", "brooklyn-nets"], ["cha", "Charlotte", "Hornets", "CHA", "charlotte-hornets"],
  ["chi", "Chicago", "Bulls", "CHI", "chicago-bulls"], ["cle", "Cleveland", "Cavaliers", "CLE", "cleveland-cavaliers"],
  ["dal", "Dallas", "Mavericks", "DAL", "dallas-mavericks"], ["den", "Denver", "Nuggets", "DEN", "denver-nuggets"],
  ["det", "Detroit", "Pistons", "DET", "detroit-pistons"], ["gs", "Golden State", "Warriors", "GSW", "golden-state-warriors"],
  ["hou", "Houston", "Rockets", "HOU", "houston-rockets"], ["ind", "Indiana", "Pacers", "IND", "indiana-pacers"],
  ["lac", "LA", "Clippers", "LAC", "la-clippers"], ["lal", "Los Angeles", "Lakers", "LAL", "los-angeles-lakers"],
  ["mem", "Memphis", "Grizzlies", "MEM", "memphis-grizzlies"], ["mia", "Miami", "Heat", "MIA", "miami-heat"],
  ["mil", "Milwaukee", "Bucks", "MIL", "milwaukee-bucks"], ["min", "Minnesota", "Timberwolves", "MIN", "minnesota-timberwolves"],
  ["no", "New Orleans", "Pelicans", "NOP", "new-orleans-pelicans"], ["ny", "New York", "Knicks", "NYK", "new-york-knicks"],
  ["okc", "Oklahoma City", "Thunder", "OKC", "oklahoma-city-thunder"], ["orl", "Orlando", "Magic", "ORL", "orlando-magic"],
  ["phi", "Philadelphia", "76ers", "PHI", "philadelphia-76ers"], ["phx", "Phoenix", "Suns", "PHX", "phoenix-suns"],
  ["por", "Portland", "Trail Blazers", "POR", "portland-trail-blazers"], ["sac", "Sacramento", "Kings", "SAC", "sacramento-kings"],
  ["sa", "San Antonio", "Spurs", "SAS", "san-antonio-spurs"], ["tor", "Toronto", "Raptors", "TOR", "toronto-raptors"],
  ["utah", "Utah", "Jazz", "UTA", "utah-jazz"], ["wsh", "Washington", "Wizards", "WAS", "washington-wizards"]
] as const;

export const TEAM_DIRECTORY: TeamSeed[] = teams.map(([id, city, name, abbreviation, slug]) => ({
  id,
  city,
  name,
  fullName: `${city} ${name}`,
  abbreviation,
  conference: divisions[id][0],
  division: divisions[id][1],
  logoUrl: `https://a.espncdn.com/i/teamlogos/nba/500/${id}.png`,
  sourceUrl: `https://www.espn.com/nba/team/roster/_/name/${id}/${slug}`
}));
