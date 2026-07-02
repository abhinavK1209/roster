import type { Player } from "@/lib/roster-sources/types";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const value = (item: string | number | undefined) => item ?? "N/A";

export function RosterTable({ players }: { players: Player[] }) {
  if (!players.length) return <div className="rounded-lg border py-20 text-center text-muted-foreground">No players are available for this roster.</div>;
  return (
    <div className="rounded-lg border overflow-x-auto">
      <Table className="min-w-[880px]">
        <TableHeader>
          <TableRow>{["Player", "#", "Pos", "Height", "Weight", "Age", "School / Country", "Experience"].map((label) => <TableHead key={label}>{label}</TableHead>)}</TableRow>
        </TableHeader>
        <TableBody>
          {players.map((player) => (
            <TableRow key={player.id}>
              <TableCell className="font-medium">{player.name}</TableCell>
              <TableCell>{value(player.jerseyNumber)}</TableCell>
              <TableCell><Badge variant="secondary">{value(player.position)}</Badge></TableCell>
              <TableCell>{value(player.height)}</TableCell>
              <TableCell>{value(player.weight)}</TableCell>
              <TableCell>{value(player.age)}</TableCell>
              <TableCell>{value(player.schoolOrCountry)}</TableCell>
              <TableCell>{value(player.experience)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
