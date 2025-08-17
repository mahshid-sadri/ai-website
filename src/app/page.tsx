import Link from "next/link";
import AutomationServices from "@/components/AutomationServices";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <>
      {/* New primary hero */}
      <AutomationServices />
      {/* Keep existing hero, moved below for later placement decisions */}
      <HeroSection />
      <section className="relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">🚀 Latest Highlights</h2>
          <p className="mt-4 text-base sm:text-lg text-foreground/70">
            Stay on top of AI news, deep-dive tutorials, and practical automation tools.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-xl border border-black/5 dark:border-white/10 p-6 bg-background/60">
              <h3 className="font-medium">AI News & Analysis</h3>
              <p className="mt-2 text-sm text-foreground/70">Curated updates to keep you focused on what matters.</p>
            </div>
            <div className="rounded-xl border border-black/5 dark:border-white/10 p-6 bg-background/60">
              <h3 className="font-medium">Tutorials</h3>
              <p className="mt-2 text-sm text-foreground/70">From quickstarts to full builds using modern AI stacks.</p>
            </div>
            <div className="rounded-xl border border-black/5 dark:border-white/10 p-6 bg-background/60">
              <h3 className="font-medium">Automations</h3>
              <p className="mt-2 text-sm text-foreground/70">Real-world workflows to automate support, ops, and more.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
