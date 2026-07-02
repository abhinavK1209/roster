import Image from "next/image";
import { notFound } from "next/navigation";
import { LastUpdatedBadge } from "@/components/last-updated-badge";
import { RosterTable } from "@/components/roster-table";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent } from "@/components/ui/card";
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
      <section className="mb-9 grid gap-4 md:grid-cols-[1fr_180px] md:items-stretch">
        <Card>
          <CardContent className="flex items-center gap-5 p-5">
            <div className="grid size-24 shrink-0 place-items-center rounded-md border bg-white p-3">
              {team.logoUrl ? <Image src={team.logoUrl} alt={`${team.fullName} logo`} width={80} height={80} /> : <span className="text-2xl font-semibold text-background">{team.abbreviation}</span>}
            </div>
            <div>
              <LastUpdatedBadge />
              <p className="eyebrow mt-4">{team.city}</p>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{team.name}</h1>
              <p className="mt-2 text-muted-foreground">{team.conference} Conference | {team.division} Division</p>
            </div>
          </CardContent>
        </Card>
        <div>
          <StatCard label="Roster size" value={team.roster.length} />
        </div>
      </section>
      <RosterTable players={team.roster} />
    </>
  );
}
