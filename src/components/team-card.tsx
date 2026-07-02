import Image from "next/image";
import Link from "next/link";
import type { Team } from "@/lib/roster-sources/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function TeamCard({ team }: { team: Team }) {
  return (
    <Card className="transition-colors hover:border-primary/60">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className="grid size-16 shrink-0 place-items-center rounded-md border bg-white p-2">
            {team.logoUrl ? <Image src={team.logoUrl} alt="" width={52} height={52} className="size-12 object-contain" /> : <span className="font-semibold text-background">{team.abbreviation}</span>}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-sm text-muted-foreground">{team.city}</p>
              <Badge variant="outline">{team.conference}</Badge>
            </div>
            <h2 className="mt-1 truncate text-2xl font-semibold tracking-tight">{team.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{team.division}</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between border-t pt-4 text-sm">
          <span className="text-muted-foreground"><strong className="text-foreground">{team.roster.length}</strong> players</span>
          <Button asChild variant="secondary" size="sm">
            <Link href={`/teams/${team.id}`}>Open</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
