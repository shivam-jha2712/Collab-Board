"use client";

import { LucideIcon } from "lucide-react";

import { Hint } from "@/components/hint";
import { Button } from "@/components/ui/button";

interface ToolButtonProps {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  isActive?: boolean;
  isDisabled?: boolean;
}

export const ToolButton = ({
  label,
  icon: Icon, //Here we are creating an alias of "icon" prop as "Icon" so that it can be directly rendred inside the export
  onClick,
  isActive,
  isDisabled,
}: ToolButtonProps) => {
  return (
    <Hint label={label} side="right" sideOffset={14}>
      <Button
        aria-label={label}
        aria-pressed={isActive}
        className="h-8 w-8 sm:h-9 sm:w-9"
        disabled={isDisabled}
        onClick={onClick}
        size="icon"
        variant={isActive ? "boardActive" : "board"}
      >
        <Icon aria-hidden="true" className="h-4 w-4" />
      </Button>
    </Hint>
  );
};
