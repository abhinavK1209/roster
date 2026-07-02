import { LastUpdatedBadge } from "@/components/last-updated-badge";
import { StatCard } from "@/components/stat-card";
import { TeamGrid } from "@/components/team-grid";
import { allPlayers, metadata, nbaData } from "@/lib/data";

export default function HomePage() {
  const easternTeams = nbaData.teams.filter((team) => team.conference === "Eastern").length;
  const westernTeams = nbaData.teams.length - easternTeams;

  return (
    <>
      <section className="mb-10">
        <LastUpdatedBadge />
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">NBA rosters, searchable and clean</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">Browse teams, filter by conference, and open full player tables without extra decoration.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <StatCard label="Teams" value={metadata.teamCount || nbaData.teams.length} />
          <StatCard label="Players" value={metadata.playerCount || allPlayers.length} />
          <StatCard label="East / West" value={`${easternTeams}/${westernTeams}`} />
        </div>
      </section>
      <TeamGrid teams={nbaData.teams} />
    </>
  );
}
