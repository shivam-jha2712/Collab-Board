import { WorkspaceBoards } from "../_components/workspace-boards";

interface WorkspacePageProps {
  searchParams: Promise<{ search?: string; favorites?: string }>;
}

export default async function WorkspacePage({ searchParams }: WorkspacePageProps) {
  return <WorkspaceBoards query={await searchParams} />;
}
