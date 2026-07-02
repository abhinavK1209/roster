import { LastUpdatedBadge } from "@/components/last-updated-badge";
import { metadata } from "@/lib/data";

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl">
      <LastUpdatedBadge />
      <h1 className="mt-6 text-5xl font-black tracking-tight">About the Hub</h1>
      <div className="mt-8 space-y-5 text-lg leading-8 text-slate-300">
        <p>NBA Roster Hub is a fast, static roster dashboard. It does not use a paid API, database, server, account system, or automatic background job.</p>
        <p>Roster information is collected from {metadata.source} by a local, rate-limited script. The script validates all 30 teams, normalizes player fields, and only replaces the existing data after a complete successful run.</p>
        <div className="panel mt-8 p-6">
          <p className="text-sm font-black uppercase tracking-[.18em] text-electric">Manual refresh</p>
          <code className="mt-4 block rounded-xl bg-black/30 px-4 py-3 text-sm text-sky-200">npm run update:rosters</code>
        </div>
      </div>
    </article>
  );
}
