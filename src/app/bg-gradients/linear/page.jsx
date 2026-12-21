import { GradientNav } from "../_components/GradientNav";
import { GradientSnippet } from "../_components/GradientSnippet";
import { ServicesGrid } from "../_components/ServicesGrid";

export const metadata = {
  title: "Linear Navy Gradient | BG Preview | CFR Solution",
  description:
    "Diagonal 125deg linear gradient sweeping smoothly from obsidian dark into Navy #12294A.",
};

const LINEAR_NAVY_CSS = `.bg-gradient-linear-navy {
  background-color: var(--dark-bg);
  background-image: linear-gradient(
    125deg,
    var(--dark-bg) 0%,
    var(--dark-bg) 34%,
    var(--navy-950) 58%,
    var(--navy-900) 80%,
    var(--navy-700) 100%
  );
}`;

const TOKENS = [
  { name: "--dark-bg", varName: "--dark-bg", hex: "#05070C" },
  { name: "--navy-950", varName: "--navy-950", hex: "#0A1628" },
  { name: "--accent", varName: "--accent", hex: "#12294A" },
  { name: "--navy-700", varName: "--navy-700", hex: "#1E4275" },
];

export default function LinearNavyGradientPage() {
  return (
    <div className="bg-gradient-linear-navy flex min-h-screen w-full flex-col overflow-x-clip text-background">
      <GradientNav />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <ServicesGrid
          eyebrow="VARIANT 02 · PURE LINEAR GRADIENT"
          title="Diagonal linear gradient from dark to Navy"
          subtitle="A single crisp 125deg linear-gradient sweeping smoothly behind the cards — ideal for hero bands, full-page dark sections, or pricing layouts."
        />
        <section id="gradient-code" className="scroll-mt-24 pt-2">
          <GradientSnippet
            classNameLabel="bg-gradient-linear-navy"
            cssCode={LINEAR_NAVY_CSS}
            tokens={TOKENS}
          />
        </section>
      </main>
    </div>
  );
}
