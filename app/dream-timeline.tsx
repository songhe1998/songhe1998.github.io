"use client";

import { useState } from "react";

const stages = [
  {
    period: "1998–2011",
    label: "Soccer",
    dream: "Becoming a professional soccer player",
    scene: "pitch",
  },
  {
    period: "2011–2017",
    label: "Ivy League",
    dream: "Getting into the Ivy League",
    scene: "campus",
  },
  {
    period: "2017–2021",
    label: "Research",
    dream: "Becoming a researcher",
    scene: "orbit",
  },
  {
    period: "2021–Present",
    label: "Great researcher",
    dream: "Becoming a great researcher",
    scene: "radar",
  },
] as const;

export function DreamTimeline() {
  const [selected, setSelected] = useState<number>(stages.length - 1);
  const stage = stages[selected];

  return (
    <section id="dream-timeline" className="dream-timeline" aria-labelledby="dream-title" data-scene={stage.scene}>
      <h2 id="dream-title">Dream Timeline</h2>
      <p className="dream-origin"><time dateTime="1998">1998</time> Born. The dreaming begins.</p>
      <fieldset className="dream-milestones">
        <legend className="sr-only">Choose a dream stage</legend>
        <div className="dream-choices">
          {stages.map(({ period, label }, index) => (
            <label key={period}>
              <input
                className="sr-only"
                type="radio"
                name="dream-stage"
                checked={selected === index}
                onChange={() => setSelected(index)}
              />
              <span className="dream-choice">
                <span className="dream-period">{period}</span>
                <span className="dream-label">{label}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="dream-details" aria-live="polite" aria-atomic="true">
        <div className="dream-panel" key={stage.scene}>
          <h3>{stage.dream}</h3>
          <div className="dream-art" aria-hidden="true">
            <span className="dream-glyph" />
          </div>
        </div>
      </div>
    </section>
  );
}
