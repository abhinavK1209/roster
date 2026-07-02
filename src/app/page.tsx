import { LastUpdatedBadge } from "@/components/last-updated-badge";
import { StatCard } from "@/components/stat-card";
import { TeamGrid } from "@/components/team-grid";
import { allPlayers, metadata, nbaData } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="mb-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <LastUpdatedBadge />
          <p className="mt-6 text-sm font-black uppercase tracking-[.25em] text-electric">The league, at a glance</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-[-.045em] sm:text-7xl">Every roster.<br /><span className="bg-gradient-to-r from-electric to-coral bg-clip-text text-transparent">One home court.</span></h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">Explore all 30 NBA teams, scan complete rosters, and find any player in seconds.</p>
        </div>
        <div className="grid min-w-72 grid-cols-2 gap-3">
          <StatCard label="Teams" value={metadata.teamCount || nbaData.teams.length} />
          <StatCard label="Players" value={metadata.playerCount || allPlayers.length} />
        </div>
      </section>
      <TeamGrid teams={nbaData.teams} />
    </>
  );
}
