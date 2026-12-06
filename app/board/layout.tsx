import { ConvexClientProvider } from "@/providers/convex-client-provider";

export default function BoardLayout({ children }: { children: React.ReactNode }) {
  return <ConvexClientProvider>{children}</ConvexClientProvider>;
}
