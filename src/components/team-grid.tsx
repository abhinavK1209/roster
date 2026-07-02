"use client";

import { useMemo, useState } from "react";
import type { Team } from "@/lib/roster-sources/types";
import { TeamCard } from "./team-card";

export function TeamGrid({ teams }: { teams: Team[] }) {
  const [query, setQuery] = useState("");
  const [conference, setConference] = useState("All");
  const visible = useMemo(() => teams.filter((team) => {
    const text = `${team.fullName} ${team.abbreviation}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (conference === "All" || team.conference === conference);
  }), [teams, query, conference]);

  return (
    <>
      <div className="panel sticky top-20 z-40 mb-7 grid gap-3 p-3 sm:grid-cols-[1fr_190px]">
        <label className="sr-only" htmlFor="team-search">Search teams</label>
        <input id="team-search" className="control" placeholder="Search a team or abbreviation…" value={query} onChange={(event) => setQuery(event.target.value)} />
        <label className="sr-only" htmlFor="conference-filter">Filter by conference</label>
        <select id="conference-filter" className="control" value={conference} onChange={(event) => setConference(event.target.value)}>
          <option>All</option><option>Eastern</option><option>Western</option>
        </select>
      </div>
      {visible.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visible.map((team) => <TeamCard key={team.id} team={team} />)}</div>
      ) : (
        <div className="panel py-20 text-center text-slate-400">No teams match those filters.</div>
      )}
    </>
  );
}
