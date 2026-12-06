import { Star } from "lucide-react"; // Importing the Star icon from Lucide-React library
import { cn } from "@/lib/utils"; // Importing utility function for classnames

interface FooterProps {
  // Type is React.ReactNode for making the type for div
  title: React.ReactNode; // Title of the footer
  authorLabel: string; // Label for the author
  createdAtLabel: string; // Label for the creation date
  isFavorite: boolean; // Indicates whether the item is marked as favorite
  onClick: () => void; // Function to handle click event
  disabled: boolean; // Specifies if the footer is disabled
}

/**
 * Footer Component: Renders the footer of an item.
 * @param title - The title of the footer.
 * @param authorLabel - The label for the author.
 * @param createdAtLabel - The label for the creation date.
 * @param isFavorite - Indicates whether the item is marked as favorite.
 * @param onClick - Function to handle click event.
 * @param disabled - Specifies if the footer is disabled.
 * @returns JSX.Element
 */
export const Footer = ({
  title,
  authorLabel,
  createdAtLabel,
  isFavorite,
  onClick,
  disabled,
}: FooterProps): JSX.Element => {
  // Function to handle click event
  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    event.stopPropagation(); // Preventing event bubbling
    event.preventDefault(); // Preventing default action

    onClick(); // Calling the onClick function
  };

  return (
    <div className="relative border-t px-4 py-3 pr-12">
      {" "}
      {/* Footer container */}
      <p className="truncate text-sm font-bold text-card-foreground">
        {title} {/* Displaying the title */}
      </p>
      {/* Displaying author label and creation date label */}
      <p className="mt-1 truncate text-xs text-muted-foreground">
        {authorLabel}, {createdAtLabel}
      </p>
      {/* Button for marking as favorite */}
      <button
        type="button"
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        aria-pressed={isFavorite}
        disabled={disabled} // Disabling the button if disabled prop is true
        onClick={handleClick} // Handling click event with handleClick function
        className={cn(
          "absolute right-2 top-2 z-20 grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-primary", // Conditional styling for button visibility
          disabled && "cursor-not-allowed opacity-75" // Conditional styling for button disabled state
        )}
      >
        <Star
          className={cn(
            "h-4 w-4", // Setting the size of the Star icon
            isFavorite && "fill-primary text-primary" // Applying blue color if isFavorite is true
          )}
        />
      </button>
    </div>
  );
};
