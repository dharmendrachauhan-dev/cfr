import { GradientNav } from "../_components/GradientNav";
import { GradientSnippet } from "../_components/GradientSnippet";
import { ServicesGrid } from "../_components/ServicesGrid";

export const metadata = {
  title: "Navy + Amber Gradient | BG Preview | CFR Solution",
  description:
    "Dark obsidian background combining Navy #12294A edge glow with a subtle Amber accent wash.",
};

const NAVY_AMBER_CSS = `.bg-gradient-navy-amber {
  background-color: var(--dark-bg);
  background-image:
    radial-gradient(ellipse 42% 55% at 100% 100%, color-mix(in srgb, var(--primary-700) 36%, transparent) 0%, transparent 70%),
    radial-gradient(ellipse 50% 72% at 100% 30%, var(--navy-600) 0%, var(--navy-900) 40%, transparent 76%),
    linear-gradient(110deg, var(--dark-bg) 0%, var(--dark-bg) 56%, var(--navy-950) 78%, var(--navy-900) 100%);
}`;

const TOKENS = [
  { name: "--dark-bg", varName: "--dark-bg", hex: "#05070C" },
  { name: "--navy-950", varName: "--navy-950", hex: "#0A1628" },
  { name: "--accent", varName: "--accent", hex: "#12294A" },
  { name: "--navy-600", varName: "--navy-600", hex: "#295696" },
  { name: "--primary-700", varName: "--primary-700", hex: "#D08606" },
];

export default function NavyAmberGradientPage() {
  return (
    <div className="bg-gradient-navy-amber flex min-h-screen w-full flex-col overflow-x-clip text-background">
      <GradientNav />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <ServicesGrid
          eyebrow="VARIANT 03 · NAVY + AMBER GLOW"
          title="Navy atmosphere warmed with subtle Amber"
          subtitle="Blends your Navy accent glow along the upper-right edge with a restrained Amber (--primary-700) warmth tucked in the lower-right corner."
        />
        <section id="gradient-code" className="scroll-mt-24 pt-2">
          <GradientSnippet
            classNameLabel="bg-gradient-navy-amber"
            cssCode={NAVY_AMBER_CSS}
            tokens={TOKENS}
          />
        </section>
      </main>
    </div>
  );
}
