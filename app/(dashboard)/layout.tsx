import { ConvexClientProvider } from "@/providers/convex-client-provider";
import { Sidebar } from "./_components/sidebar";
import { Navbar } from "./_components/navbar";
import { OrgSidebar } from "./_components/org-sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ConvexClientProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto grid max-w-screen-2xl gap-4 px-4 py-5 sm:px-6 lg:grid-cols-[3.5rem_12rem_minmax(0,1fr)] lg:gap-6 lg:py-8">
          <Sidebar />
          <OrgSidebar />
          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </ConvexClientProvider>
  );
}
