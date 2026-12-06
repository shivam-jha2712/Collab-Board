import { Loader } from "lucide-react";
import { InfoSkeleton } from "./info";
import { ParticipantsSkeleton } from "./participants";
import { ToolbarSkeleton } from "./toolbar";

export function Loading() {
  return (
    <main className="editor-canvas relative grid h-full w-full place-items-center overflow-hidden" aria-busy="true">
      <div className="absolute inset-x-2 top-2 flex justify-between gap-2 sm:inset-x-4 sm:top-4">
        <InfoSkeleton />
        <ParticipantsSkeleton />
      </div>
      <ToolbarSkeleton />
      <div role="status" className="editor-panel flex items-center gap-2 px-4 py-3 text-sm">
        <Loader aria-hidden="true" className="h-4 w-4 animate-spin text-primary" />
        Loading board
      </div>
    </main>
  );
}
