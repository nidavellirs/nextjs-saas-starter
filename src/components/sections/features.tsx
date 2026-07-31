import { Gauge, Moon, Palette, ShieldCheck, Type, Zap } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Next.js 16 App Router",
    description: "Server Components, streaming, and the latest React 19 features out of the box.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description: "Zero-config, CSS-first theming with design tokens you control in one file.",
  },
  {
    icon: Moon,
    title: "Dark mode",
    description: "System-aware light/dark themes wired up with next-themes and no flicker.",
  },
  {
    icon: Type,
    title: "Typed UI kit",
    description: "Accessible, cva-powered components you own — no black-box dependency.",
  },
  {
    icon: Gauge,
    title: "Fast by default",
    description: "Optimized fonts, images, and metadata for great Core Web Vitals.",
  },
  {
    icon: ShieldCheck,
    title: "Sensible defaults",
    description: "ESLint, strict TypeScript, and a clean project structure ready to scale.",
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Everything you need to launch
        </h2>
        <p className="mt-4 text-muted-foreground">
          Batteries included, opinions optional. Delete what you don&apos;t need.
        </p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
