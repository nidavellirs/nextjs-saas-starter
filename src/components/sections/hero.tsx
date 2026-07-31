import { ArrowRight, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:py-32">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground">
          <Star className="h-4 w-4 text-primary" />
          Production-ready Next.js 16 + Tailwind v4
        </div>

        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl">
          Ship your SaaS in&nbsp;days, not months
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
          A clean, typed, dark-mode-ready starter with a landing page, reusable UI
          components, and sensible defaults — so you can focus on your product.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg" })}
          >
            Get started <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
