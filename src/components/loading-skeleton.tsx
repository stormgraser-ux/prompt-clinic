export function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="rounded-xl border border-warm-accent/20 bg-warm-card p-6">
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-warm-muted/10 animate-pulse" />
          <div className="h-4 w-5/6 rounded bg-warm-muted/10 animate-pulse" />
          <div className="h-4 w-4/6 rounded bg-warm-muted/10 animate-pulse" />
          <div className="h-4 w-full rounded bg-warm-muted/10 animate-pulse" />
          <div className="h-4 w-3/4 rounded bg-warm-muted/10 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
