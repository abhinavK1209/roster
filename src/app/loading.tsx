export default function Loading() {
  return (
    <div className="grid min-h-[50vh] place-items-center" role="status">
      <div className="flex items-center gap-3 text-slate-400">
        <span className="size-5 animate-spin rounded-full border-2 border-electric border-t-transparent" />
        Loading the court…
      </div>
    </div>
  );
}
