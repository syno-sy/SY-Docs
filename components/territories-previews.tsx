// Pictures of the real page with sample data, saved in public/previews/territories.
const src = (name: string) => `/previews/territories/${name}.webp`;

const boxes = [
  ['influence', 'A gang holds the zone'],
  ['police', 'Police hold it: free to take'],
  ['war', 'During a war'],
  ['war-ending', 'The last 3 minutes'],
];

// The same three shapes a zone can have in shared/config.lua
const shapes = [
  ['Circle', <circle key="circle" cx="60" cy="45" r="32" />],
  ['Box', <rect key="box" x="28" y="24" width="64" height="42" transform="rotate(-25 60 45)" />],
  ['Free shape', <polygon key="free" points="52,8 70,14 82,34 94,52 78,74 40,82 26,72 22,46 30,24" />],
] as const;

export function TerritoriesHero() {
  return <img src={src('territories')} alt="A war about to start in East V: the countdown in the middle and the war box at the bottom right" width={1920} height={1080} className="not-prose my-8 w-full rounded-xl" />;
}

export function TerritoriesShot({ src: name, alt, width = 1920, height = 1080 }: { src: string; alt: string; width?: number; height?: number }) {
  return <img src={src(name)} alt={alt} width={width} height={height} loading="lazy" className="mx-auto rounded-xl" />;
}

export function TerritoriesBoxes() {
  return (
    <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">
      {boxes.map(([name, label]) => (
        <figure key={name}>
          <img src={src(name)} alt={label} width={880} height={460} loading="lazy" className="w-full rounded-lg" />
          <figcaption className="mt-2 text-center text-sm text-fd-muted-foreground">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function TerritoriesShapes() {
  return (
    <div className="not-prose my-6 grid grid-cols-3 gap-4">
      {shapes.map(([label, shape]) => (
        <figure key={label} className="rounded-lg border bg-fd-card p-3">
          <svg viewBox="0 0 120 90" aria-hidden className="w-full fill-fd-primary/20 stroke-fd-primary" strokeWidth="2" strokeLinejoin="round">
            {shape}
          </svg>
          <figcaption className="mt-2 text-center text-sm text-fd-muted-foreground">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
