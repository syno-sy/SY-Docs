import Link from 'next/link';
import { resources } from '@/lib/resources';

export function ResourceGrid() {
  return (
    <div className="not-prose mt-6 grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4">
      {resources.map((r) => (
        <Link
          key={r.href}
          href={r.href}
          className="flex flex-col gap-2 rounded-xl border bg-fd-card p-5 transition-colors hover:border-fd-primary hover:bg-fd-primary/5"
        >
          <span className="font-semibold">{r.name}</span>
          <span className="text-sm text-fd-muted-foreground">{r.description}</span>
          <span className="mt-auto flex gap-1.5 pt-2">
            {r.tags.map((t) => (
              <span key={t} className="rounded-full bg-fd-primary/10 px-2 py-0.5 text-xs font-semibold text-fd-primary">
                {t}
              </span>
            ))}
          </span>
        </Link>
      ))}
    </div>
  );
}
