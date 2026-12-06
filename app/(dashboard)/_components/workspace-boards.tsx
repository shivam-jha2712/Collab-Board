"use client";

import { useOrganization } from "@clerk/nextjs";
import { BoardList } from "./board-list";
import { EmptyOrg } from "./empty-org";

interface WorkspaceBoardsProps {
  query: { search?: string; favorites?: string };
}

export function WorkspaceBoards({ query }: WorkspaceBoardsProps) {
  const { organization } = useOrganization();

  return (
    <div className="space-y-5">
      <header>
        {organization && <p className="mb-1 truncate text-sm font-semibold text-muted-foreground">{organization.name}</p>}
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{organization ? (query.favorites ? "Favorites" : "Team boards") : "Your workspace"}</h1>
      </header>
      {organization ? <BoardList orgId={organization.id} query={query} /> : <EmptyOrg />}
    </div>
  );
}
