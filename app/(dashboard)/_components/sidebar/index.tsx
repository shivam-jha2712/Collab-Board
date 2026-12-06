import { List } from "./list";
import { NewButton } from "./new-button";

export const Sidebar = () => {
  return (
    <aside aria-label="Organization shortcuts" className="hidden self-start rounded-xl border bg-card p-1.5 lg:flex lg:flex-col lg:gap-3">
      {/*bg-blue-950  bg-black bg-opacity-95*/}
      <List /> {/*List of Orgs created */}
      <NewButton /> {/*Button to create Orgs */}
    </aside>
  );
};
