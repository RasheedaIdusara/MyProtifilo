import { useState } from "react";
import { FiCode, FiPause, FiPlay } from "react-icons/fi";
import { technologies } from "../data/technologies";

export default function TechStack() {
  const [paused, setPaused] = useState(false);
  const label = paused ? "Play tech stack animation" : "Pause tech stack animation";

  return (
    <section id="tech-stack" aria-labelledby="stack-heading" className="stack-band">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="stack-toolbar">
          <h2 id="stack-heading" className="stack-heading">My tech stack</h2>
          <button className="stack-control" type="button" aria-label={label} title={label}
            aria-controls="stack-track" onClick={() => setPaused(value => !value)}>
            {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
          </button>
        </div>
        <div className="stack-window">
          <div id="stack-track" className="stack-track" data-paused={paused}
            style={{ "--stack-duration": `${technologies.length * 4}s` }}>
            {[false, true].map(isCopy => (
              <ul key={String(isCopy)} className="stack-list" aria-hidden={isCopy || undefined}>
                {technologies.map(({ name, icon: Icon = FiCode }) => (
                  <li key={name}><Icon aria-hidden="true" />{name}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
