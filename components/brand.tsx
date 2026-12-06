import { Layers } from "lucide-react";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="inline-flex w-fit items-center gap-2 whitespace-nowrap text-base font-bold tracking-tight sm:text-lg">
      <span className="rounded-lg bg-[#b8f7c2] p-1.5 text-[#112419]">
        <Layers aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5" />
      </span>
      Collab Board
    </Link>
  );
}
