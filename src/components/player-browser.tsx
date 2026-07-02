"use client";

import { useMemo, useState } from "react";
import type { Player, Team } from "@/lib/roster-sources/types";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type LeaguePlayer = Player & { team: Team };
const show = (value: string | number | undefined) => value ?? "N/A";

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
      <div className="sticky top-20 z-40 mb-6 grid gap-3 rounded-lg border bg-background p-3 md:grid-cols-4">
        <Input aria-label="Search players" placeholder="Search player" value={query} onChange={(event) => setQuery(event.target.value)} />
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
      <p className="mb-3 text-sm text-muted-foreground"><span className="text-foreground">{visible.length}</span> players</p>
      {visible.length ? (
        <div className="rounded-lg border overflow-x-auto">
          <Table className="min-w-[760px]">
            <TableHeader>
              <TableRow>{["Player", "Team", "#", "Position", "Height", "Weight", "Age"].map((label) => <TableHead key={label}>{label}</TableHead>)}</TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((player) => (
                <TableRow key={`${player.team.id}-${player.id}`}>
                  <TableCell className="font-medium">{player.name}</TableCell>
                  <TableCell>{player.team.abbreviation}</TableCell>
                  <TableCell>{show(player.jerseyNumber)}</TableCell>
                  <TableCell>{show(player.position)}</TableCell>
                  <TableCell>{show(player.height)}</TableCell>
                  <TableCell>{show(player.weight)}</TableCell>
                  <TableCell>{show(player.age)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : <div className="rounded-lg border py-20 text-center text-muted-foreground">No players match those filters.</div>}
    </>
  );
}
