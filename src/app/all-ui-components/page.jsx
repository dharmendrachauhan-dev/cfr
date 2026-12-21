import Link from "next/link";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Select,
  Textarea,
} from "@/components/ui";
import {
  ButtonStateDemo,
  DismissibleAlertDemo,
  SampleFormDemo,
  SelectionControlsDemo,
} from "./InteractiveDemos";

export const metadata = {
  title: "All UI Components | CFR Solution",
  description:
    "Reusable JavaScript UI component library powered by global CSS palette tokens.",
};

const SEMANTIC_TOKENS = [
  {
    name: "Primary",
    token: "--primary",
    hex: "#FAB232",
    swatchClass: "bg-primary border-primary-600/30",
    note: "Buttons, highlights & active accents",
  },
  {
    name: "Accent",
    token: "--accent",
    hex: "#12294A",
    swatchClass: "bg-accent border-accent",
    note: "Navy — dark sections, strong actions & focus",
  },
  {
    name: "Text",
    token: "--foreground",
    hex: "#1A1408",
    swatchClass: "bg-foreground border-foreground",
    note: "Warm near-black body & heading copy",
  },
  {
    name: "Background",
    token: "--background",
    hex: "#FFFDF8",
    swatchClass: "bg-background border-primary-300",
    note: "Default page canvas",
  },
  {
    name: "Surface",
    token: "--surface",
    hex: "#FFECCC",
    swatchClass: "bg-surface border-primary-300",
    note: "Amber 100 — soft tint & cards",
  },
];

const AMBER_SCALE = [
  { step: "50", hex: "#FFF8EB", swatchClass: "bg-primary-50 border-primary-200", textClass: "text-foreground" },
  { step: "100", hex: "#FFECCC", swatchClass: "bg-primary-100 border-primary-200", textClass: "text-foreground" },
  { step: "200", hex: "#FFDA99", swatchClass: "bg-primary-200 border-primary-300", textClass: "text-foreground" },
  { step: "300", hex: "#FEC668", swatchClass: "bg-primary-300 border-primary-400", textClass: "text-foreground" },
  { step: "400", hex: "#FBBB4B", swatchClass: "bg-primary-400 border-primary-500", textClass: "text-foreground" },
  { step: "500", hex: "#FAB232", swatchClass: "bg-primary-500 border-primary-600", textClass: "text-foreground" },
  { step: "600", hex: "#F9A006", swatchClass: "bg-primary-600 border-primary-700", textClass: "text-foreground" },
  { step: "700", hex: "#D08606", swatchClass: "bg-primary-700 border-primary-800", textClass: "text-background" },
  { step: "800", hex: "#A66C07", swatchClass: "bg-primary-800 border-primary-900", textClass: "text-background" },
  { step: "900", hex: "#815508", swatchClass: "bg-primary-900 border-primary-950", textClass: "text-background" },
  { step: "950", hex: "#472F06", swatchClass: "bg-primary-950 border-primary-950", textClass: "text-background" },
];

const NAV_LINKS = [
  { href: "#colors", label: "Colors" },
  { href: "#buttons", label: "Buttons" },
  { href: "#badges", label: "Badges" },
  { href: "#cards", label: "Cards" },
  { href: "#inputs", label: "Inputs & Select" },
  { href: "#toggles", label: "Checkboxes & Toggles" },
  { href: "#alerts", label: "Alerts" },
  { href: "#dark-section", label: "Navy Section" },
  { href: "#form-preview", label: "Form Preview" },
];

function Section({ id, title, description, children }) {
  return (
    <section
      id={id}
      className="flex w-full min-w-0 scroll-mt-24 flex-col gap-5 border-b border-primary-200 pb-12 last:border-b-0"
    >
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          {title}
        </h2>
        {description && (
          <p className="max-w-3xl text-sm leading-relaxed text-primary-900 sm:text-base">
            {description}
          </p>
        )}
      </div>
      <div className="w-full min-w-0">{children}</div>
    </section>
  );
}

export default function AllUiComponentsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-background text-foreground">
      {/* Header */}
      <header className="w-full border-b border-primary-200 bg-primary-50">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="accent" dot>
              CFR Solution Design System
            </Badge>
            <Link
              href="/"
              className="inline-flex min-h-9 items-center rounded-lg border border-primary-300 bg-background px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              &larr; Back to Home
            </Link>
          </div>
          <div className="flex max-w-3xl flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              All UI Components
            </h1>
            <p className="text-sm leading-relaxed text-primary-900 sm:text-base">
              Reusable JavaScript components located in{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-primary-950">
                src/components/ui/
              </code>
              . Every color pulls directly from{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-primary-950">
                src/app/globals.css
              </code>{" "}
              and every layout uses responsive widths to prevent overflow.
            </p>
          </div>
          <nav
            aria-label="Component sections"
            className="flex flex-wrap gap-2 pt-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-8 items-center rounded-full border border-primary-300 bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary-600 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* Color Palette */}
        <Section
          id="colors"
          title="Color Palette"
          description="Global CSS tokens defined in src/app/globals.css and mapped into Tailwind v4 via @theme inline."
        >
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {SEMANTIC_TOKENS.map((item) => (
                <Card key={item.token} variant="default" className="min-w-0">
                  <div
                    className={`h-20 w-full border-b ${item.swatchClass}`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {item.name}
                      </span>
                      <span className="font-mono text-xs text-primary-900">
                        {item.hex}
                      </span>
                    </div>
                    <code className="truncate font-mono text-xs text-primary-800">
                      {item.token}
                    </code>
                    <p className="mt-1 text-xs leading-snug text-primary-900">
                      {item.note}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-900">
                Amber / Primary Scale (50–950)
              </h3>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11">
                {AMBER_SCALE.map((shade) => (
                  <div
                    key={shade.step}
                    className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-primary-200 bg-background"
                  >
                    <div
                      className={`flex h-16 w-full items-end p-2 border-b ${shade.swatchClass} ${shade.textClass}`}
                    >
                      <span className="text-xs font-bold leading-none">
                        {shade.step}
                      </span>
                    </div>
                    <span className="truncate px-2 py-1.5 font-mono text-[11px] text-primary-900">
                      {shade.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Buttons */}
        <Section
          id="buttons"
          title="Buttons"
          description="Consistent heights, high-contrast colors, keyboard focus rings, loading spinner, and safe full-width stacking on mobile."
        >
          <div className="flex flex-col gap-6">
            <Card variant="tint" padding="md" className="gap-5">
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary-900">
                  Variants
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="accent">Accent Navy</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="dark">Dark Amber</Button>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-primary-200 pt-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary-900">
                  Sizes
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium (Default)</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-primary-200 pt-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary-900">
                  Interactive &amp; Disabled States
                </span>
                <ButtonStateDemo />
              </div>

              <div className="flex flex-col gap-2.5 border-t border-primary-200 pt-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary-900">
                  Full-width Responsive Grid
                </span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <Button fullWidth variant="primary">
                    Save Changes
                  </Button>
                  <Button fullWidth variant="accent">
                    Publish Release
                  </Button>
                  <Button fullWidth variant="outline">
                    Cancel Action
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        {/* Badges */}
        <Section
          id="badges"
          title="Badges"
          description="Compact status labels with optional leading indicator dots."
        >
          <Card variant="default" padding="md" className="gap-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="primary">Primary</Badge>
              <Badge variant="accent">Accent</Badge>
              <Badge variant="soft">Soft Tint</Badge>
              <Badge variant="subtle">Subtle</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="dark">Dark</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 border-t border-primary-200 pt-4">
              <Badge variant="primary" dot size="sm">
                Active
              </Badge>
              <Badge variant="accent" dot size="sm">
                In Review
              </Badge>
              <Badge variant="soft" dot size="sm">
                Draft
              </Badge>
              <Badge variant="subtle" dot>
                Scheduled
              </Badge>
              <Badge variant="outline" dot>
                Pending Approval
              </Badge>
            </div>
          </Card>
        </Section>

        {/* Cards */}
        <Section
          id="cards"
          title="Cards"
          description="Equal-width responsive cards built with min-w-0 and overflow-hidden so long content never breaks the grid."
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <Card variant="default">
              <CardHeader>
                <Badge variant="subtle" size="sm" className="w-fit">
                  Default
                </Badge>
                <CardTitle>Standard Card</CardTitle>
                <CardDescription>
                  Clean white-warm canvas bordered with Amber 200.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-primary-900">
                  Ideal for dashboard metrics, directory items, and listings.
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="primary" fullWidth>
                  Open Details
                </Button>
              </CardFooter>
            </Card>

            <Card variant="surface">
              <CardHeader>
                <Badge variant="primary" size="sm" className="w-fit">
                  Surface
                </Badge>
                <CardTitle>Soft Tint Card</CardTitle>
                <CardDescription>
                  Uses --surface (Amber 100 #FFECCC) for gentle emphasis.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-primary-950/85">
                  Highlights featured items without competing with primary CTAs.
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="accent" fullWidth>
                  Explore More
                </Button>
              </CardFooter>
            </Card>

            <Card variant="tint">
              <CardHeader>
                <Badge variant="outline" size="sm" className="w-fit">
                  Tint
                </Badge>
                <CardTitle>Subtle Cream Card</CardTitle>
                <CardDescription>
                  Built on Amber 50 for secondary groups and sidebars.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-primary-900">
                  Keeps visual hierarchy calm across dense multi-column pages.
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="outline" fullWidth>
                  View Summary
                </Button>
              </CardFooter>
            </Card>

            <Card variant="accent">
              <CardHeader>
                <Badge variant="outlineLight" size="sm" className="w-fit">
                  Accent
                </Badge>
                <CardTitle className="text-background">Navy Feature Card</CardTitle>
                <CardDescription className="text-primary-100">
                  High-contrast --accent (#12294A) surface for callouts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-primary-50/90">
                  Pairs naturally with Amber primary buttons and warm text.
                </p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="primary" fullWidth>
                  Get Started
                </Button>
              </CardFooter>
            </Card>
          </div>
        </Section>

        {/* Inputs & Select */}
        <Section
          id="inputs"
          title="Inputs, Select & Textarea"
          description="Full-width form fields with visible labels, helper/error text, icons, and strong keyboard focus rings."
        >
          <Card variant="default" padding="md">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Input
                label="Standard Input"
                placeholder="Enter project name"
                helperText="Uses full container width (w-full min-w-0)."
              />
              <Input
                label="Search Input"
                type="search"
                placeholder="Search components or tokens..."
                leadingIcon={
                  <svg
                    className="size-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                }
              />
              <Select
                label="Select Dropdown"
                placeholder="Choose a role"
                defaultValue="frontend"
                options={[
                  { value: "frontend", label: "Frontend Engineer" },
                  { value: "design", label: "UI / UX Designer" },
                  { value: "pm", label: "Product Manager" },
                  { value: "qa", label: "Quality Assurance" },
                ]}
                helperText="Native select with branded chevron indicator."
              />
              <Input
                label="Input with Error"
                defaultValue="invalid-email"
                error="Please enter a valid email address."
              />
              <Input
                label="Disabled Input"
                defaultValue="Read-only organization ID"
                disabled
              />
              <Select
                label="Disabled Select"
                defaultValue="locked"
                options={[{ value: "locked", label: "Workspace Default" }]}
                disabled
              />
              <div className="md:col-span-2">
                <Textarea
                  label="Textarea"
                  placeholder="Write a brief project description..."
                  helperText="Vertically resizable while constrained to container width."
                />
              </div>
            </div>
          </Card>
        </Section>

        {/* Checkboxes & Toggles */}
        <Section
          id="toggles"
          title="Checkboxes & Toggles"
          description="Custom accessible checkboxes (with indeterminate state) and cross-browser switch controls with 44px minimum touch targets."
        >
          <SelectionControlsDemo />
        </Section>

        {/* Alerts */}
        <Section
          id="alerts"
          title="Alerts"
          description="Contextual banners using global CSS tokens with clear icons and optional dismissal."
        >
          <div className="flex flex-col gap-3.5">
            <Alert variant="brand" title="Brand notice (Amber surface)">
              New components added to src/components/ui/ inherit your global
              theme automatically.
            </Alert>
            <Alert variant="info" title="Information (Navy accent)">
              Use the @/components/ui barrel import from any route inside src/.
            </Alert>
            <Alert variant="subtle" title="Subtle tip">
              Wrap sibling inputs in a responsive CSS grid with min-w-0 to avoid
              horizontal overflow on narrow screens.
            </Alert>
            <Alert variant="warning" title="Attention required">
              Remember to test both mobile (360px+) and desktop breakpoints when
              adding complex tables or toolbars.
            </Alert>
            <Alert variant="dark" title="Dark banner (Navy #12294A)">
              High-contrast announcement banner suited for top-level or footer
              callouts.
            </Alert>
            <DismissibleAlertDemo />
          </div>
        </Section>

        {/* Dark Section Preview */}
        <section
          id="dark-section"
          className="w-full min-w-0 scroll-mt-24 overflow-hidden rounded-3xl bg-accent p-6 text-background shadow-sm sm:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant="primary" size="sm">
                  Dark Section
                </Badge>
                <Badge variant="outlineLight" size="sm">
                  --accent (#12294A)
                </Badge>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-background sm:text-3xl">
                Consistent Contrast on Navy Sections
              </h2>
              <p className="text-sm leading-relaxed text-primary-100 sm:text-base">
                Dark sections use the exact Navy accent token from globals.css
                paired with Amber primary actions and warm light text so contrast
                stays crisp across every screen size.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button variant="primary" size="lg">
                Primary Action
              </Button>
              <Button variant="outlineLight" size="lg">
                Learn More
              </Button>
            </div>
          </div>
        </section>

        {/* Combined Form Preview */}
        <Section
          id="form-preview"
          title="Combined Form Preview"
          description="Real-world card layout showing multiple components working together with proper responsive spacing and width constraints."
        >
          <SampleFormDemo />
        </Section>
      </main>
    </div>
  );
}
