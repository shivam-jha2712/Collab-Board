"use client";
// Component responsible for rendering a card representing a board.

// Importing necessary modules and components
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { MoreHorizontal } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { Skeleton } from "@/components/ui/skeleton";
import { Actions } from "@/components/actions";
import { useApiMutation } from "@/hooks/use-api-mutation";
import { api } from "@/convex/_generated/api";

import { Footer } from "./footer";
import { Overlay } from "./overlay";

import { toast } from "sonner";

// Defining props for the BoardCard component
interface BoardCardProps {
  id: string; // Unique identifier for the board
  title: string; // Title of the board
  authorName: string; // Name of the board's author
  authorId: string; // Unique identifier of the board's author
  createdAt: number; // Timestamp representing the creation date of the board
  imageUrl: string; // URL of the image representing the board
  orgId: string; // Unique identifier of the organization to which the board belongs
  isFavorite: boolean; // Indicates whether the board is marked as favorite
}

// BoardCard component definition
export const BoardCard = ({
  id,
  title,
  authorId,
  authorName,
  createdAt,
  imageUrl,
  orgId,
  isFavorite,
}: BoardCardProps) => {
  const { userId } = useAuth();

  // This is regarding the lable for the boards like who created it and when was it created
  const authorLabel = userId === authorId ? "You" : authorName;
  const createdAtLabel = formatDistanceToNow(createdAt, {
    addSuffix: true,
  });

  // What this does is that it takes up a create action of making a replica of the board within the favorite section as well. In terms of schema it creates up a seperate schema in convex of user
  const { mutate: onFavorite, pending: pendingFavorite } = useApiMutation(
    api.board.favorite
  );

  const { mutate: onUnfavorite, pending: pendingUnfavorite } = useApiMutation(
    api.board.unfavorite
  );

  const toggleFavorite = () => {
    if (isFavorite) {
      onUnfavorite({ id }).catch(() => toast.error("Failed to UnFavorite"));
    } else {
      onFavorite({ id, orgId }).catch(() => toast.error("Failed to Favorite"));
    }
  };
  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-colors hover:border-primary/60">
      <Link
        href={`/board/${id}`}
        aria-label={`Open ${title}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      />
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image src={imageUrl} alt="" fill sizes="(max-width: 640px) 100vw, 280px" className="object-cover transition-transform group-hover:scale-105 motion-reduce:transform-none" />
        <Overlay />
        <Actions id={id} title={title} side="bottom">
          <button type="button" aria-label={`Actions for ${title}`} className="absolute right-2 top-2 z-20 grid h-9 w-9 place-items-center rounded-full border bg-card text-card-foreground shadow-sm hover:bg-accent">
            <MoreHorizontal aria-hidden="true" className="h-5 w-5" />
          </button>
        </Actions>
      </div>
      <Footer
        title={title}
        isFavorite={isFavorite}
        authorLabel={authorLabel}
        createdAtLabel={createdAtLabel}
        onClick={toggleFavorite}
        disabled={pendingFavorite || pendingUnfavorite}
      />
    </article>
  );
};

BoardCard.Skeleton = function BoardCardSkeleton() {
  return (
    <div className="aspect-[4/3] overflow-hidden rounded-2xl border">
      <Skeleton className="h-full w-full" />
    </div>
  );
};
