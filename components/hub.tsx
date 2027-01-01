import Link from 'next/link';
import { resources } from '@/lib/resources';

export function ResourceGrid() {
  return (
    <div className="not-prose mt-6 grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4">
      {resources.map((r) => (
        <Link
          key={r.href}
          href={r.href}
          className="flex flex-col overflow-hidden rounded-xl border bg-fd-card transition-colors hover:border-fd-primary hover:bg-fd-primary/5"
        >
          {/* Empty alt: the name right below already says what the picture shows */}
          {r.images.length === 1 ? (
            <img src={r.images[0]} alt="" width={1920} height={1080} className="aspect-video w-full object-cover" />
          ) : (
            <span className="flex aspect-video items-start justify-center gap-[4%] overflow-hidden bg-linear-to-br from-[#fd366e]/40 to-[#fd366e]/5 pt-[6%]">
              {r.images.map((src) => (
                <img key={src} src={src} alt="" width={398} height={826} className="h-auto w-[27%] rounded-[13%/6.2%]" />
              ))}
            </span>
          )}
          <span className="flex flex-1 flex-col gap-2 p-5">
            <span className="font-semibold">{r.name}</span>
            <span className="text-sm text-fd-muted-foreground">{r.description}</span>
            <span className="mt-auto flex flex-wrap gap-1.5 pt-2">
              {r.tags.map((t) => (
                <span key={t} className="rounded-full bg-fd-primary/10 px-2 py-0.5 text-xs font-semibold text-fd-primary">
                  {t}
                </span>
              ))}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
