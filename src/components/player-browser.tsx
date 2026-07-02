"use client";

import { useMemo, useState } from "react";
import type { Player, Team } from "@/lib/roster-sources/types";

type LeaguePlayer = Player & { team: Team };
const show = (value: string | number | undefined) => value ?? "—";

export function PlayerBrowser({ players }: { players: LeaguePlayer[] }) {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("All");
  const [position, setPosition] = useState("All");
  const [conference, setConference] = useState("All");

  const teams = useMemo(() => [...new Map(players.map((player) => [player.team.id, player.team])).values()].sort((a, b) => a.fullName.localeCompare(b.fullName)), [players]);
  const positions = useMemo(() => [...new Set(players.map((player) => player.position).filter(Boolean))].sort(), [players]);
  const visible = useMemo(() => players.filter((player) =>
    player.name.toLowerCase().includes(query.toLowerCase()) &&
    (team === "All" || player.team.id === team) &&
    (position === "All" || player.position === position) &&
    (conference === "All" || player.team.conference === conference)
  ), [players, query, team, position, conference]);

  return (
    <>
      <div className="panel sticky top-20 z-40 mb-6 grid gap-3 p-3 md:grid-cols-4">
        <input aria-label="Search players" className="control" placeholder="Search player…" value={query} onChange={(event) => setQuery(event.target.value)} />
        <select aria-label="Filter by team" className="control" value={team} onChange={(event) => setTeam(event.target.value)}>
          <option value="All">All teams</option>
          {teams.map((item) => <option key={item.id} value={item.id}>{item.fullName}</option>)}
        </select>
        <select aria-label="Filter by position" className="control" value={position} onChange={(event) => setPosition(event.target.value)}>
          <option value="All">All positions</option>
          {positions.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select aria-label="Filter by conference" className="control" value={conference} onChange={(event) => setConference(event.target.value)}>
          <option value="All">All conferences</option><option>Eastern</option><option>Western</option>
        </select>
      </div>
      <p className="mb-3 text-sm text-slate-400">{visible.length} players</p>
      {visible.length ? (
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-slate-400">
              <tr>{["Player", "Team", "#", "Position", "Height", "Weight", "Age"].map((label) => <th key={label} className="px-5 py-4">{label}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {visible.map((player) => (
                <tr key={`${player.team.id}-${player.id}`} className="hover:bg-white/[.04]">
                  <td className="px-5 py-4 font-bold">{player.name}</td>
                  <td className="px-5 py-4 text-electric">{player.team.abbreviation}</td>
                  <td className="px-5 py-4 text-slate-300">{show(player.jerseyNumber)}</td>
                  <td className="px-5 py-4 text-slate-300">{show(player.position)}</td>
                  <td className="px-5 py-4 text-slate-300">{show(player.height)}</td>
                  <td className="px-5 py-4 text-slate-300">{show(player.weight)}</td>
                  <td className="px-5 py-4 text-slate-300">{show(player.age)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <div className="panel py-20 text-center text-slate-400">No players match those filters.</div>}
    </>
  );
}
