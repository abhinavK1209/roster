import Image from "next/image";
import { notFound } from "next/navigation";
import { LastUpdatedBadge } from "@/components/last-updated-badge";
import { RosterTable } from "@/components/roster-table";
import { StatCard } from "@/components/stat-card";
import { nbaData } from "@/lib/data";

export function generateStaticParams() {
  return nbaData.teams.map((team) => ({ teamId: team.id }));
}

export default async function TeamPage({ params }: { params: Promise<{ teamId: string }> }) {
  const { teamId } = await params;
  const team = nbaData.teams.find((item) => item.id === teamId);
  if (!team) notFound();

  return (
    <>
      <section className="mb-9 flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <div className="flex items-center gap-5">
          <div className="grid size-24 place-items-center rounded-3xl bg-white p-3 shadow-glow">
            {team.logoUrl ? <Image src={team.logoUrl} alt={`${team.fullName} logo`} width={80} height={80} /> : <span className="text-2xl font-black text-ink">{team.abbreviation}</span>}
          </div>
          <div>
            <LastUpdatedBadge />
            <p className="mt-4 text-sm font-black uppercase tracking-[.2em] text-electric">{team.city}</p>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{team.name}</h1>
            <p className="mt-2 text-slate-400">{team.conference} Conference · {team.division} Division</p>
          </div>
        </div>
        <div className="w-full md:w-44"><StatCard label="Roster size" value={team.roster.length} /></div>
      </section>
      <RosterTable players={team.roster} />
    </>
  );
}
