import { GradientNav } from "./_components/GradientNav";
import { GradientSnippet } from "./_components/GradientSnippet";
import { ServicesGrid } from "./_components/ServicesGrid";

export const metadata = {
  title: "Side Glow Gradient | BG Preview | CFR Solution",
  description:
    "Reference-matched dark obsidian background with right-edge Navy glow gradient.",
};

const SIDE_GLOW_CSS = `.bg-gradient-side-glow {
  background-color: var(--dark-bg);
  background-image:
    radial-gradient(ellipse 46% 70% at 100% 50%, var(--navy-600) 0%, var(--navy-900) 36%, transparent 74%),
    linear-gradient(90deg, var(--dark-bg) 0%, var(--dark-bg) 62%, var(--navy-950) 80%, var(--navy-700) 100%);
}`;

const TOKENS = [
  { name: "--dark-bg", varName: "--dark-bg", hex: "#05070C" },
  { name: "--navy-950", varName: "--navy-950", hex: "#0A1628" },
  { name: "--accent", varName: "--accent", hex: "#12294A" },
  { name: "--navy-700", varName: "--navy-700", hex: "#1E4275" },
  { name: "--navy-600", varName: "--navy-600", hex: "#295696" },
];

export default function SideGlowGradientPage() {
  return (
    <div className="bg-gradient-side-glow flex min-h-screen w-full flex-col overflow-x-clip text-background">
      <GradientNav />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <ServicesGrid
          eyebrow="VARIANT 01 · SIDE GLOW (REFERENCE)"
          title="Dark canvas with a right-edge Navy glow"
          subtitle="Matches your screenshot's obsidian-to-luminous-edge balance, replacing the purple glow with shades derived directly from your Navy accent (#12294A)."
        />
        <section id="gradient-code" className="scroll-mt-24 pt-2">
          <GradientSnippet
            classNameLabel="bg-gradient-side-glow"
            cssCode={SIDE_GLOW_CSS}
            tokens={TOKENS}
          />
        </section>
      </main>
    </div>
  );
}
