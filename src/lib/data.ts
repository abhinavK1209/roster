import rosterData from "@/data/nba-rosters.json";
import metadataData from "@/data/metadata.json";
import type { NBAData, RosterMetadata } from "@/lib/roster-sources/types";

export const nbaData = rosterData as NBAData;
export const metadata = metadataData as RosterMetadata;

export const allPlayers = nbaData.teams.flatMap((team) =>
  team.roster.map((player) => ({ ...player, team }))
);

export function formatUpdated(value: string) {
  if (!value) return "Not updated yet";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}
