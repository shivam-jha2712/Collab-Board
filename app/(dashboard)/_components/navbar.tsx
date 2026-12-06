"use client";

import { OrganizationSwitcher, UserButton, useOrganization } from "@clerk/nextjs";
import { Brand } from "@/components/brand";
import { ModeToggle } from "@/components/mode-toggle";
import { SearchInput } from "./search-input";
import { InviteButton } from "./invite-button";

export function Navbar() {
  const { organization } = useOrganization();

  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:gap-6">
        <Brand />
        <div className="order-last w-full md:order-none md:min-w-32 md:flex-1">
          <SearchInput />
        </div>
        <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-3">
          {organization && <InviteButton />}
          <ModeToggle />
          <UserButton />
        </div>
        <div className="w-full min-w-0 sm:order-none sm:w-auto">
          <OrganizationSwitcher hidePersonal />
        </div>
      </div>
    </header>
  );
}
