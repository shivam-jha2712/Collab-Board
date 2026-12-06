"use client";

import Link from "next/link";
import { ArrowLeft, MoreHorizontal } from "lucide-react";
import { useQuery } from "convex/react";
import { Actions } from "@/components/actions";
import { Button } from "@/components/ui/button";
import { Hint } from "@/components/hint";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useRenameModal } from "@/store/use-rename-modals";

export function Info({ boardId }: { boardId: string }) {
  const { onOpen } = useRenameModal();
  const data = useQuery(api.board.get, { id: boardId as Id<"boards"> });

  if (!data) return <InfoSkeleton />;

  return (
    <div className="editor-panel flex h-12 min-w-0 items-center gap-1 px-1">
      <Hint label="All boards" side="bottom">
        <Button asChild size="icon" variant="board" className="shrink-0">
          <Link href="/workspace" aria-label="Back to all boards">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          </Link>
        </Button>
      </Hint>
      <Hint label="Rename board" side="bottom">
        <Button
          variant="board"
          className="h-9 min-w-0 justify-start px-2 font-bold"
          onClick={() => onOpen(data._id, data.title)}
        >
          <span className="max-w-[24rem] truncate">{data.title}</span>
        </Button>
      </Hint>
      <Actions id={data._id} title={data.title} side="bottom" sideOffset={10}>
        <Button size="icon" variant="board" aria-label="Board actions" className="shrink-0">
          <MoreHorizontal aria-hidden="true" className="h-5 w-5" />
        </Button>
      </Actions>
    </div>
  );
}

export function InfoSkeleton() {
  return <div className="editor-panel h-12 w-52 animate-pulse" aria-hidden="true" />;
}
