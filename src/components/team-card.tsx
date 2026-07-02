import Image from "next/image";
import Link from "next/link";
import type { Team } from "@/lib/roster-sources/types";

export function TeamCard({ team }: { team: Team }) {
  return (
    <Link href={`/teams/${team.id}`} className="panel group relative overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-electric/40">
      <div className="absolute -right-12 -top-12 size-36 rounded-full bg-electric/10 blur-3xl transition group-hover:bg-electric/20" />
      <div className="relative flex items-start gap-4">
        <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white/95 p-2">
          {team.logoUrl ? <Image src={team.logoUrl} alt="" width={52} height={52} className="size-12 object-contain" /> : <span className="font-black text-ink">{team.abbreviation}</span>}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-electric">{team.city}</p>
          <h2 className="mt-1 truncate text-xl font-black tracking-tight">{team.name}</h2>
          <p className="mt-1 text-sm text-slate-400">{team.conference} · {team.division}</p>
        </div>
      </div>
      <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
        <span className="text-slate-400"><strong className="text-white">{team.roster.length}</strong> players</span>
        <span className="font-semibold text-electric transition group-hover:translate-x-1">View roster →</span>
      </div>
    </Link>
  );
}
