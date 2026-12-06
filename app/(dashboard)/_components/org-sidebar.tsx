"use client";

import { LayoutDashboard, Star } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { label: "Team boards", href: "/workspace", icon: LayoutDashboard },
  { label: "Favorites", href: "/workspace?favorites=true", icon: Star },
];

export function OrgSidebar() {
  const favorites = Boolean(useSearchParams().get("favorites"));

  return (
    <nav aria-label="Board views" className="flex w-fit max-w-full gap-1 self-start rounded-xl border bg-card p-1.5 lg:w-full lg:flex-col">
      {links.map(({ label, href, icon: Icon }, index) => {
        const active = favorites === (index === 1);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring",
              active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
