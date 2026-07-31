import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-card px-8 py-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to build?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Clone the repo, run one command, and start shipping. It&apos;s MIT-licensed
          and yours to customize.
        </p>
        <div className="mt-8">
          <Button size="lg">
            Get started <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
