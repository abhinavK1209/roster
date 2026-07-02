import type { Team, TeamSeed } from "./types";

export interface RosterSourceAdapter {
  readonly name: string;
  getTeams(): TeamSeed[];
  fetchRoster(team: TeamSeed): Promise<Team>;
}
