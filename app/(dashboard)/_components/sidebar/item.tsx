"use client";

import Image from "next/image";
import { useOrganization, useOrganizationList } from "@clerk/nextjs";

import { cn } from "@/lib/utils";
import { Hint } from "@/components/hint";
// This is from the shadcn ui which was installed earlier while setting up the project
/**
 * Component responsible for rendering an item with its image.
 * Props include 'id', 'name', and 'imageUrl'.
 * Uses the 'Image' component to display the item's image.
 * Provides a clickable interface with a hover effect.
 */
interface ItemProps {
  id: string; // Unique identifier for the item
  name: string; // Name of the item
  imageUrl: string; // URL of the item's image
}

export const Item = ({ id, name, imageUrl }: ItemProps) => {
  // Fetching organization data using the 'useOrganization' hook
  const { organization } = useOrganization();

  // Fetching setActive function from the 'useOrganizationList' hook
  const { setActive } = useOrganizationList();

  // Checking if the current item is active based on organization id
  const isActive = organization?.id === id;

  // Function to handle item click
  const onClick = () => {
    if (!setActive) return;

    // Setting the active organization
    setActive({ organization: id });
  };

  return (
    <li className="aspect-square">
      {/* Displaying the item's image */}
      <Hint label={name} side="right" align="start" sideOffset={18}>
        <button
          type="button"
          aria-label={name}
          aria-pressed={isActive}
          onClick={onClick}
          className={cn(
            "relative block h-full w-full overflow-hidden rounded-lg ring-offset-2 ring-offset-card transition-opacity hover:opacity-100",
            isActive ? "ring-2 ring-primary" : "opacity-75"
          )}
        >
          <Image fill alt="" src={imageUrl} sizes="44px" className="object-cover" />
        </button>
      </Hint>
    </li>
  );
};
