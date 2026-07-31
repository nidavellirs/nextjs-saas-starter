/** Central place to edit your product's identity. */
export const site = {
  name: "Nidavellirs Starter",
  description:
    "An opinionated Next.js 16 + Tailwind v4 starter for shipping SaaS products fast.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Live demo + source — used by the hero/CTA buttons.
  demoUrl: "https://nextjs-saas-starter-iota.vercel.app",
  repoUrl: "https://github.com/sumitchouksey/nextjs-saas-starter",
  // The repo/company behind this template — swap for your own.
  builtBy: "Nidavellirs",
  builtByUrl: "https://nidavellirs.com",
  nav: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;
