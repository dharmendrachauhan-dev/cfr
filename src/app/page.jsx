import Link from "next/link";
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background px-4 py-12 text-foreground sm:px-6 lg:px-8">
      <main className="w-full max-w-2xl">
        <Card variant="surface" padding="lg" className="gap-6">
          <CardHeader className="p-0 sm:p-0">
            <Badge variant="accent" dot className="w-fit">
              CFR Solution
            </Badge>
            <CardTitle as="h1" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Starter Setup Ready
            </CardTitle>
            <CardDescription className="text-base text-primary-950/80 opacity-100">
              Your Next.js JavaScript project is organized inside{" "}
              <code className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[0.9em]">
                src/
              </code>{" "}
              with global theme tokens in{" "}
              <code className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[0.9em]">
                src/app/globals.css
              </code>{" "}
              and reusable components in{" "}
              <code className="rounded bg-background/80 px-1.5 py-0.5 font-mono text-[0.9em]">
                src/components/ui/
              </code>
              .
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 p-0 sm:flex-row sm:p-0">
            <Link
              href="/all-ui-components"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-primary bg-primary px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
            >
              View All UI Components &rarr;
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
