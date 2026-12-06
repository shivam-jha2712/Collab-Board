export const Overlay = () => {
  return (
    <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 transition-opacity group-hover:opacity-100"></div>
    // This has a className of group which is also present in that of index.tsx of board-card thus they function in sync in terms of CSS if they have the same className
  );
};
