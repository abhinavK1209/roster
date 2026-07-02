"use client";

import { useMemo, useState } from "react";
import type { Team } from "@/lib/roster-sources/types";
import { TeamCard } from "./team-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TeamGrid({ teams }: { teams: Team[] }) {
  const [query, setQuery] = useState("");
  const [conference, setConference] = useState("All");
  const visible = useMemo(() => teams.filter((team) => {
    const text = `${team.fullName} ${team.abbreviation}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (conference === "All" || team.conference === conference);
  }), [teams, query, conference]);

  return (
    <>
      <div className="sticky top-20 z-40 mb-7 rounded-lg border bg-background p-3">
        <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto] lg:items-center">
          <label className="sr-only" htmlFor="team-search">Search teams</label>
          <Input id="team-search" className="h-10" placeholder="Search team, city, or abbreviation" value={query} onChange={(event) => setQuery(event.target.value)} />
          <div className="grid grid-cols-3 gap-2" aria-label="Filter by conference">
            {["All", "Eastern", "Western"].map((item) => {
              const active = conference === item;
              return (
                <Button
                  key={item}
                  type="button"
                  variant={active ? "default" : "outline"}
                  onClick={() => setConference(item)}
                >
                  {item}
                </Button>
              );
            })}
          </div>
          <div className="hidden min-w-28 text-right text-sm text-muted-foreground lg:block">
            <span className="text-foreground">{visible.length}</span> teams
          </div>
        </div>
      </div>
      {visible.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visible.map((team) => <TeamCard key={team.id} team={team} />)}</div>
      ) : (
        <div className="rounded-lg border py-20 text-center text-muted-foreground">No teams match those filters.</div>
      )}
    </>
  );
}
