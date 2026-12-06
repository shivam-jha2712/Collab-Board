"use client";
import { toast } from "sonner"; // Importing the toast notification library
import { cn } from "@/lib/utils"; // Importing utility function for classnames
// import { useMutation } from "convex/react"; // Importing useMutation hook from Convex library
import { Plus } from "lucide-react"; // Importing Plus icon from Lucide-React library
import { api } from "@/convex/_generated/api"; // Importing the API endpoint from the Convex generated files
import { useApiMutation } from "@/hooks/use-api-mutation"; // Importing custom hook for handling API mutations
import { useRouter } from "next/navigation";
import { useProModal } from "@/store/use-pro-modals";

interface NewBoardButtonProps {
  orgId: string;
  disabled?: boolean;
}

/**
 * NewBoardButton Component: Renders a button to create a new board.
 * @param orgId - The organization ID.
 * @param disabled - Specifies if the button should be disabled.
 * @returns JSX.Element
 */
export const NewBoardButton = ({
  orgId,
  disabled,
}: NewBoardButtonProps): JSX.Element => {
  const router = useRouter();
  const { onOpen } = useProModal(); // destructured onOpen function from useProModal hook
  // Using the useApiMutation hook for handling API mutations
  const { mutate, pending } = useApiMutation(api.board.create);

  // Function to handle button click event
  const onClick = () => {
    mutate({
      orgId,
      title: "Untitled",
    })
      .then((id) => {
        toast.success("Board Created Successfully!"); // Displaying success message on board creation
        router.push(`/board/${id}`);
      })
      .catch(() => 
      {

        toast.error("Failed to create board!")
        onOpen();
      }); // Displaying error message on failure along with the promodal showing up
    
  };

  return (
    <button
      disabled={pending || disabled} // Disabling the button if there's a pending mutation or if explicitly disabled
      onClick={onClick} // Handling click event with onClick function
      className={cn(
        "flex min-h-48 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-primary/50 bg-accent/30 px-4 py-6 text-primary transition-colors enabled:hover:bg-accent",
        (pending || disabled) &&
          "cursor-not-allowed opacity-60" // Applying conditional styles based on pending or disabled state
      )}
    >
      <Plus aria-hidden="true" className="h-10 w-10 rounded-xl bg-accent p-2" />{" "}
      {/* Plus icon for visual representation */}
      <p className="text-sm font-bold">New board</p>{" "}
      {/* Text label for the button */}
    </button>
  );
};
