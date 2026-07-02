import { LastUpdatedBadge } from "@/components/last-updated-badge";
import { PlayerBrowser } from "@/components/player-browser";
import { allPlayers } from "@/lib/data";

export default function PlayersPage() {
  return (
    <>
      <LastUpdatedBadge />
      <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">All Players</h1>
      <p className="mb-8 mt-3 text-muted-foreground">Search and filter the full league roster.</p>
      <PlayerBrowser players={allPlayers} />
    </>
  );
}
