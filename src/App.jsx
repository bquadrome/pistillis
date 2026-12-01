import { useState } from 'react';
import { config } from './config.js';
import { useCountdown } from './useCountdown.js';

const pad = (n) => String(n).padStart(2, '0');

const UNITS = [
  ['d', 'Giorni'],
  ['h', 'Ore'],
  ['m', 'Minuti'],
  ['s', 'Secondi'],
];

export default function App() {
  const time = useCountdown(config.launch);
  const [logoOk, setLogoOk] = useState(Boolean(config.logo));

  return (
    <main className="cs">
      {(config.video || config.image) && (
        <div className="cs__media" aria-hidden="true">
          {config.video ? (
            <video className="cs__bg" src={config.video} poster={config.image || undefined} autoPlay loop muted playsInline />
          ) : (
            <img className="cs__bg" src={config.image} alt="" />
          )}
        </div>
      )}

      <div className="cs__inner">
        {logoOk && <img className="cs__logo" src={config.logo} alt="ACE" onError={() => setLogoOk(false)} />}

        <h1 className="cs__title">{config.title}</h1>

        {time.done ? (
          <a className="cs__open" href={config.storeUrl}>
            {config.openLabel}
          </a>
        ) : (
          <div className="cs__timer" role="timer" aria-live="off">
            {UNITS.map(([key, label]) => (
              <div key={key}>
                <span>{pad(time[key])}</span>
                <small>{label}</small>
              </div>
            ))}
          </div>
        )}

        {config.dateLabel && <p className="cs__date">{config.dateLabel}</p>}
      </div>
    </main>
  );
}
