export type Conference = "Eastern" | "Western";

export type Player = {
  id: string;
  name: string;
  jerseyNumber?: string;
  position?: string;
  height?: string;
  weight?: string;
  birthdate?: string;
  age?: number;
  schoolOrCountry?: string;
  experience?: string;
  sourceUrl?: string;
};

export type Team = {
  id: string;
  name: string;
  city: string;
  fullName: string;
  abbreviation: string;
  conference: Conference;
  division: string;
  logoUrl?: string;
  sourceUrl: string;
  roster: Player[];
};

export type NBAData = { teams: Team[] };

export type RosterMetadata = {
  lastUpdated: string;
  source: string;
  teamCount: number;
  playerCount: number;
  warnings: string[];
};

export type TeamSeed = Omit<Team, "roster">;
