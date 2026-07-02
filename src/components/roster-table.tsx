import type { Player } from "@/lib/roster-sources/types";

const value = (item: string | number | undefined) => item ?? "—";

export function RosterTable({ players }: { players: Player[] }) {
  if (!players.length) return <div className="panel py-20 text-center text-slate-400">No players are available for this roster.</div>;
  return (
    <div className="panel overflow-x-auto">
      <table className="w-full min-w-[880px] text-left text-sm">
        <thead className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-slate-400">
          <tr>{["Player", "#", "Pos", "Height", "Weight", "Age", "School / Country", "Experience"].map((label) => <th key={label} className="px-5 py-4 font-bold">{label}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {players.map((player) => (
            <tr key={player.id} className="transition hover:bg-white/[.04]">
              <td className="px-5 py-4 font-bold text-white">{player.name}</td>
              <td className="px-5 py-4 text-slate-300">{value(player.jerseyNumber)}</td>
              <td className="px-5 py-4"><span className="rounded-md bg-electric/10 px-2 py-1 font-bold text-electric">{value(player.position)}</span></td>
              <td className="px-5 py-4 text-slate-300">{value(player.height)}</td>
              <td className="px-5 py-4 text-slate-300">{value(player.weight)}</td>
              <td className="px-5 py-4 text-slate-300">{value(player.age)}</td>
              <td className="px-5 py-4 text-slate-300">{value(player.schoolOrCountry)}</td>
              <td className="px-5 py-4 text-slate-300">{value(player.experience)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
