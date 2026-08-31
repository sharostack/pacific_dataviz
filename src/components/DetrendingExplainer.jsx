import { GROUPS } from '../config.js'

const STEPS = [
  'Observed SST anomaly',
  'Remove fitted linear time trend',
  'Remaining year-to-year variation',
  'Compare with ONI',
]

export default function DetrendingExplainer() {
  return (
    <section id="detrend" className="section detrend">
      <div className="section-head reveal-on-scroll">
        <p className="eyebrow">05 / Separating the signals</p>
        <h2>
          Look past the fitted <em>linear</em> trend.
        </h2>
        <p>
          Both groups show positive long-term trends, but the strength of the linear trend differs. Removing the linear trend lets us examine whether the ENSO relationship remains after accounting for that underlying change.
        </p>
        <p className="note">
          This step removes the fitted linear time trend. It does not remove all effects of climate change.
        </p>
      </div>
      <ol className="process reveal-on-scroll">
        {STEPS.map((step, i) => (
          <li key={step}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {step}
          </li>
        ))}
      </ol>
      <div className="trend-grid">
        <article>
          <p>{GROUPS.southern.region}</p>
          <strong>
            +{GROUPS.southern.trend.toFixed(4)} <small>°C/year</small>
          </strong>
          <span>R² = {GROUPS.southern.r2Display}</span>
        </article>
        <article>
          <p>{GROUPS.central.region}</p>
          <strong>
            +{GROUPS.central.trend.toFixed(4)} <small>°C/year</small>
          </strong>
          <span>R² = {GROUPS.central.r2Display}</span>
        </article>
      </div>
    </section>
  )
}
