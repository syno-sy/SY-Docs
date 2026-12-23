import Link from 'next/link';
import { ResourceGrid } from '@/components/hub';
import { githubUrl } from '@/lib/layout.shared';

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6">
      <section className="relative mx-auto max-w-3xl py-24 text-center">
        <div aria-hidden className="absolute inset-x-[10%] inset-y-[15%] -z-10 rounded-full bg-[#fd366e]/30 blur-3xl" />
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fd-primary">FiveM resources</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Documentation for <span className="text-[#fd366e]">SY</span> resources
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-fd-muted-foreground">
          Install, configure and integrate every SY resource for ESX, QBCore and Qbox servers.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/docs" className="rounded-lg bg-[#fd366e] px-5 py-2.5 font-semibold text-[#1a0610] transition hover:bg-[#ff5a87]">
            Continue to documentation →
          </Link>
          <a href={githubUrl} className="rounded-lg border px-5 py-2.5 font-semibold transition hover:border-[#fd366e]">
            GitHub
          </a>
        </div>
      </section>
      <section className="pb-20">
        <h2 className="text-2xl font-bold">Resources</h2>
        <ResourceGrid />
      </section>
    </main>
  );
}
