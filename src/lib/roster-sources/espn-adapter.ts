import * as cheerio from "cheerio";
import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import type { RosterSourceAdapter } from "./source-adapter";
import { TEAM_DIRECTORY } from "./team-directory";
import type { Player, Team, TeamSeed } from "./types";

const USER_AGENT = "NBA-Roster-Hub/1.0 (manual educational roster refresh; respectful rate limiting)";
const CACHE_DIR = path.join(process.cwd(), ".cache", "rosters");
const SCRAPLING_FETCHER = path.join(process.cwd(), "scripts", "scrapling-fetch.py");
const execFileAsync = promisify(execFile);

function clean(value?: string) {
  const result = value?.replace(/\s+/g, " ").trim();
  return result && result !== "--" ? result : undefined;
}

function playerId(team: TeamSeed, name: string) {
  return `${team.abbreviation}-${name}`
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function isUsableRosterHtml(html: string) {
  return html.length > 10_000 && html.includes("/nba/player/");
}

async function fetchWithScrapling(team: TeamSeed) {
  const mode = process.env.SCRAPLING_FETCH_MODE ?? "auto";
  const { stdout } = await execFileAsync("python3", [SCRAPLING_FETCHER, team.sourceUrl, "--mode", mode], {
    encoding: "buffer",
    maxBuffer: 10 * 1024 * 1024,
    timeout: 60_000
  });
  return stdout.toString("utf8");
}

async function fetchWithNativeFetch(team: TeamSeed) {
  const response = await fetch(team.sourceUrl, {
    headers: { "user-agent": USER_AGENT, accept: "text/html" },
    signal: AbortSignal.timeout(20_000)
  });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.text();
}

async function getHtml(team: TeamSeed) {
  await mkdir(CACHE_DIR, { recursive: true });
  const cachePath = path.join(CACHE_DIR, `${team.id}.html`);

  try {
    const cached = await readFile(cachePath, "utf8");
    if (isUsableRosterHtml(cached)) return cached;
  } catch {
    // A missing development cache is expected.
  }

  let html: string;
  try {
    html = await fetchWithScrapling(team);
  } catch (error) {
    console.warn(
      `Scrapling backend failed for ${team.fullName}; falling back to native fetch. ${
        error instanceof Error ? error.message : String(error)
      }`
    );
    html = await fetchWithNativeFetch(team);
  }
  if (!isUsableRosterHtml(html)) {
    throw new Error("Downloaded page did not include roster player links; existing cache was left unchanged.");
  }
  await writeFile(cachePath, html, "utf8");
  return html;
}

function parseRoster(html: string, team: TeamSeed): Player[] {
  const $ = cheerio.load(html);
  const players = new Map<string, Player>();

  $("table tbody tr").each((_, row) => {
    const cells = $(row).find("td").toArray().map((cell) => clean($(cell).text()));
    const link = $(row).find('a[href*="/nba/player/"]').filter((__, element) => Boolean(clean($(element).text()))).first();
    const name = clean(link.text());
    if (!name || name.toLowerCase() === "name") return;

    const sourcePath = link.attr("href");
    const player: Player = {
      id: playerId(team, name),
      name,
      jerseyNumber: clean($(row).find(".roster-jersey").text()),
      position: cells[2],
      age: cells[3] && /^\d+$/.test(cells[3]) ? Number(cells[3]) : undefined,
      height: cells[4],
      weight: cells[5],
      schoolOrCountry: cells[6],
      sourceUrl: sourcePath ? new URL(sourcePath, "https://www.espn.com").toString() : team.sourceUrl
    };
    players.set(player.id, player);
  });

  return [...players.values()];
}

export class EspnRosterAdapter implements RosterSourceAdapter {
  readonly name = "ESPN public team roster pages via Scrapling backend";

  getTeams() {
    return TEAM_DIRECTORY;
  }

  async fetchRoster(team: TeamSeed): Promise<Team> {
    const html = await getHtml(team);
    return { ...team, roster: parseRoster(html, team) };
  }
}
