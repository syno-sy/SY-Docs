import type { CSSProperties } from 'react';
import styles from './previews.module.css';

// Screenshots of the live demo (public/phone), saved in public/previews.
const shots = [
  { src: 'lock.png', label: 'Lock screen' },
  { src: 'messages.png', label: 'Messages' },
  { src: 'home.png', label: 'Home screen' },
  { src: 'banking.png', label: 'Banking' },
  { src: 'weather.png', label: 'Weather' },
];

export function Previews() {
  return (
    <div className={styles.stage}>
      <div className={styles.glow} aria-hidden="true" />
      {shots.map((shot, i) => (
        <figure key={shot.src} className={styles.shot} style={{ '--i': i, '--offset': i - 2 } as CSSProperties}>
          <img src={`/previews/${shot.src}`} alt={`SY SmartPhone ${shot.label}`} width={398} height={826} loading={i === 2 ? 'eager' : 'lazy'} />
          <figcaption>{shot.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
