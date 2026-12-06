import { Layers } from "lucide-react";

export function Loading() {
  return (
    <div role="status" className="flex h-full items-center justify-center gap-3 bg-background text-sm font-semibold text-muted-foreground">
      <Layers aria-hidden="true" className="h-6 w-6 animate-pulse text-primary" />
      Loading workspace
    </div>
  );
}
