import Image from "next/image";

export const EmptySearch = () => {
  return (
    <div className="workspace-empty">
      <Image
        src="/empty-search.svg"
        alt="Empty Search"
        height={160}
        width={160}
      />
      <h2 className="text-2xl font-semibold mt-6">No matching boards</h2>
      <p className="text-muted-foreground text-sm mt-2">
        Try Searching for Something else!
      </p>
    </div>
  );
};
