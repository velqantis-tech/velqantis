import { siteConfig } from "@/lib/site-config";

/**
 * Homepage — phase 0 skeleton.
 * The full dual-pillar homepage (approvals + works, stats strip, motion
 * scenes, editorial sheet system) is built in its own phase.
 */
export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-primary">
          Interior fitout — Dubai, UAE
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold text-ink-heading md:text-5xl">
          Interior fitout approvals and fitout works in Dubai
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-body">
          {siteConfig.brandName} handles fitout approvals and fitout works across Dubai —
          bilingual service in English and Arabic, from first permit to final handover.
        </p>
      </section>
    </>
  );
}
