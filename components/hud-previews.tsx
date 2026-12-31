// Pictures of the live demo (public/hud), saved in public/previews/hud.
const src = (name: string) => `/previews/hud/${name}.webp`;

const gauges = [
  ['car', 'Car'],
  ['police', 'Emergency'],
  ['sport', 'Sports car'],
  ['motorcycle', 'Motorcycle'],
  ['drift', 'Drift'],
  ['boat', 'Boat'],
  ['helicopter', 'Helicopter'],
  ['plane', 'Plane'],
  ['bicycle', 'Bicycle'],
];

export function HudShot({ src: name, alt }: { src: string; alt: string }) {
  return <img src={src(name)} alt={alt} width={1920} height={1080} loading="lazy" className="w-full rounded-xl" />;
}

export function HudHero() {
  return (
    <a href="/hud/" className="not-prose my-8 block overflow-hidden rounded-xl" aria-label="Open the live demo">
      <img src={src('hud')} alt="SY Hud in a sports car, with minimap, balances and speedometer" width={1920} height={1080} className="w-full" />
    </a>
  );
}

export function HudGauges() {
  return (
    <div className="not-prose my-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
      {gauges.map(([name, label]) => (
        <figure key={name}>
          <img src={src(name)} alt={`${label} speedometer`} width={664} height={520} loading="lazy" className="w-full rounded-lg" />
          <figcaption className="mt-2 text-center text-sm text-fd-muted-foreground">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function HudDetails() {
  return (
    <div className="not-prose my-6 grid items-center gap-4 sm:grid-cols-2">
      <img src={src('money')} alt="Tags beside the balances: minus $12 cash and plus $5,000 bank" width={880} height={760} loading="lazy" className="w-full rounded-lg" />
      <img src={src('belt')} alt="Seatbelt warning: Fasten your seatbelt" width={800} height={240} loading="lazy" className="w-full rounded-lg" />
    </div>
  );
}
