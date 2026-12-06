import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";
import {
  ArrowDown,
  ArrowRight,
  Circle,
  Layers,
  MousePointer2,
  Pencil,
  Square,
  StickyNote,
  Users,
} from "lucide-react";
import Link from "next/link";
import { Brand } from "@/components/brand";

const features = [
  {
    icon: Pencil,
    title: "Put ideas on the canvas",
    description:
      "Sketch freely, add sticky notes, and use shapes and text to map a plan or draft a wireframe.",
  },
  {
    icon: Users,
    title: "Work together live",
    description:
      "Invite teammates to your organization and see their cursors and changes as they work.",
  },
  {
    icon: Layers,
    title: "Keep projects organized",
    description:
      "Group boards by organization, search by name, and star the boards you return to often.",
  },
];

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#b8f7c2] px-5 py-2.5 text-sm font-bold text-[#112419] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8f7c2]";

function BoardPreview() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#42574c] bg-[#18251f] shadow-2xl shadow-black/30">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-[#42574c] px-4 py-3 text-sm sm:px-5">
        <span className="flex items-center gap-2 font-semibold text-white">
          <Layers aria-hidden="true" className="h-4 w-4 text-[#b8f7c2]" />
          Launch planning
        </span>
        <span className="text-xs text-[#b4c7bc]">Sample board</span>
      </figcaption>
      <div className="relative min-h-[320px] bg-[#f3f3e8] bg-[radial-gradient(#c4cfc0_1px,transparent_1px)] [background-size:18px_18px] sm:min-h-[365px]">
        <div
          aria-hidden="true"
          className="absolute left-3 top-4 hidden flex-col items-center gap-4 rounded-xl border border-[#ced9cd] bg-white p-2.5 text-[#294638] sm:flex"
        >
          <MousePointer2 className="h-4 w-4" />
          <Pencil className="h-4 w-4" />
          <StickyNote className="h-4 w-4" />
          <Square className="h-4 w-4" />
          <Circle className="h-4 w-4" />
        </div>
        <div className="ml-[8%] mr-[7%] pt-10 text-[#183226] sm:ml-[17%]">
          <p className="text-xl font-bold sm:text-2xl">
            Plan the first release
          </p>
          <div className="mt-8 grid grid-cols-3 items-start gap-2 text-xs font-semibold sm:gap-4 sm:text-sm">
            <div className="-rotate-3 rounded-sm bg-[#fbe298] p-2.5 shadow-md sm:min-h-24 sm:p-4">
              Map the onboarding flow
            </div>
            <div className="mt-5 rotate-3 rounded-sm bg-[#c9ecc8] p-2.5 shadow-md sm:min-h-24 sm:p-4">
              Sketch the home screen
            </div>
            <div className="-rotate-2 rounded-sm bg-[#ddcff6] p-2.5 shadow-md sm:min-h-24 sm:p-4">
              Review with the team
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-[32%] flex items-start gap-1 text-[#315c44]"
        >
          <MousePointer2 className="h-5 w-5 fill-current" />
          <span className="mt-3 rounded-full bg-[#315c44] px-2.5 py-1 text-xs font-semibold text-white">
            Maya
          </span>
        </div>
        <div
          aria-hidden="true"
          className="absolute bottom-[25%] right-[11%] flex items-start gap-1 text-[#69469b]"
        >
          <MousePointer2 className="h-5 w-5 fill-current" />
          <span className="mt-3 rounded-full bg-[#69469b] px-2.5 py-1 text-xs font-semibold text-white">
            Sam
          </span>
        </div>
      </div>
    </figure>
  );
}

export default function OverviewPage() {
  return (
    <div className="min-h-screen bg-[#101a15] text-[#f5f8ef]">
      <header className="border-b border-[#304237]">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8"
        >
          <Brand />
          <div className="flex items-center gap-3 sm:gap-6">
            <a
              href="#about"
              className="hidden text-sm text-[#c0d2c6] hover:text-white sm:inline"
            >
              About the project
            </a>
            <SignedOut>
              <SignInButton
                forceRedirectUrl="/workspace"
                signUpForceRedirectUrl="/workspace"
              >
                <button
                  type="button"
                  className="rounded-full px-2 py-2 text-sm font-semibold hover:text-[#b8f7c2]"
                >
                  Sign in
                </button>
              </SignInButton>
              <SignUpButton
                forceRedirectUrl="/workspace"
                signInForceRedirectUrl="/workspace"
              >
                <button type="button" className={primaryButton}>
                  Sign up
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/workspace" className={primaryButton}>
                Open workspace{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </SignedIn>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-8">
        <section className="grid items-center gap-8 py-12 md:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
          <div>
            <p className="mb-4 text-sm font-bold text-[#b8f7c2]">
              A real-time whiteboard for teams
            </p>
            <h1 className="max-w-xl text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Turn ideas into a shared plan.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#bfd0c4]">
              Brainstorm, sketch wireframes, and plan your next project together
              on one canvas.
            </p>
            <a
              href="#features"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#678171] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#25372c]"
            >
              Explore features{" "}
              <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <BoardPreview />
        </section>

        <section
          id="features"
          aria-labelledby="features-heading"
          className="scroll-mt-6 border-t border-[#304237] py-10 sm:py-12"
        >
          <h2
            id="features-heading"
            className="text-3xl font-bold tracking-tight"
          >
            What you can do
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#35493d] bg-[#17251d] p-6"
              >
                <Icon
                  aria-hidden="true"
                  className="mb-4 h-5 w-5 text-[#b8f7c2]"
                />
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-[#bfd0c4]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="about-heading"
          className="grid scroll-mt-6 gap-3 border-t border-[#304237] py-10 sm:grid-cols-[1fr_2fr]"
        >
          <h2 id="about-heading" className="text-2xl font-bold tracking-tight">
            About the project
          </h2>
          <p className="max-w-2xl leading-relaxed text-[#bfd0c4]">
            Collab Board is a project built with Next.js and TypeScript.
            Liveblocks synchronizes canvas edits and cursors, Convex stores
            board data, and Clerk handles accounts and organizations.
          </p>
        </section>
      </main>
    </div>
  );
}
