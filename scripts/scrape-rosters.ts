import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { EspnRosterAdapter } from "../src/lib/roster-sources/espn-adapter";
import type { NBAData, RosterMetadata, Team } from "../src/lib/roster-sources/types";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const DATA_PATH = path.join(DATA_DIR, "nba-rosters.json");
const META_PATH = path.join(DATA_DIR, "metadata.json");
const WAIT_MS = 650;
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function atomicJsonWrite(target: string, value: unknown) {
  const temp = `${target}.tmp`;
  await writeFile(temp, `${JSON.stringify(value, null, 2)}\n`, "utf8");
  await rename(temp, target);
}

async function main() {
  const source = new EspnRosterAdapter();
  const seeds = source.getTeams();
  if (seeds.length !== 30) throw new Error(`Expected 30 NBA teams, received ${seeds.length}.`);

  const teams: Team[] = [];
  const warnings: string[] = [];

  console.log(`Updating ${seeds.length} teams from ${source.name}...`);
  for (const [index, seed] of seeds.entries()) {
    try {
      const team = await source.fetchRoster(seed);
      if (team.roster.length === 0) warnings.push(`${team.fullName} returned 0 players.`);
      teams.push(team);
      console.log(`[${index + 1}/30] ${team.fullName}: ${team.roster.length} players`);
    } catch (error) {
      throw new Error(`Could not update ${seed.fullName}: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (index < seeds.length - 1) await delay(WAIT_MS);
  }

  const playerCount = teams.reduce((total, team) => total + team.roster.length, 0);
  const data: NBAData = { teams };
  const metadata: RosterMetadata = {
    lastUpdated: new Date().toISOString(),
    source: source.name,
    teamCount: teams.length,
    playerCount,
    warnings
  };

  await mkdir(DATA_DIR, { recursive: true });
  await atomicJsonWrite(DATA_PATH, data);
  await atomicJsonWrite(META_PATH, metadata);
  console.log(`Done: ${teams.length} teams and ${playerCount} players.`);
  warnings.forEach((warning) => console.warn(`Warning: ${warning}`));
}

main().catch(async (error) => {
  await rm(`${DATA_PATH}.tmp`, { force: true });
  await rm(`${META_PATH}.tmp`, { force: true });
  console.error(error instanceof Error ? error.message : error);
  console.error("Existing roster JSON was left unchanged.");
  process.exitCode = 1;
});
