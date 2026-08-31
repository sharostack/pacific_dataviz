export default function Hero() {
  return (
    <section className="hero" aria-labelledby="story-title">
      <div className="hero-sea" aria-hidden="true">
        <svg className="waves" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path className="wave wave-a" d="M0,224 C240,176 360,272 720,224 C1080,176 1200,256 1440,208 L1440,320 L0,320 Z" />
          <path className="wave wave-b" d="M0,256 C300,208 420,288 720,248 C1020,208 1260,280 1440,240 L1440,320 L0,320 Z" />
          <path className="wave wave-c" d="M0,280 C180,248 540,300 900,268 C1260,236 1320,292 1440,272 L1440,320 L0,320 Z" />
        </svg>
        <div className="particles">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} style={{ '--i': i }} />
          ))}
        </div>
      </div>
      <div className="hero-copy reveal-on-scroll">
        <p className="eyebrow">Pacific DataViz Challenge · 2026</p>
        <h1 id="story-title">
          One Pacific,
          <br />
          <em>Two</em> Temperature
          <br />
          Responses
        </h1>
        <p className="lede">
          How ENSO is associated with contrasting sea-surface temperature patterns across Pacific island regions, 2000–2025
        </p>
        <p className="intro">
          Across the Pacific, sea-surface temperatures do not move as one. Seven island countries reveal two distinct regional patterns—and their relationships with ENSO point in opposite directions.
        </p>
        <a className="scroll-cue" href="#groups">
          Continue <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}
