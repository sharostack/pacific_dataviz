import { DATAWRAPPER_ONI_URL, LOCAL_CHARTS } from '../config.js'
import ChartEmbed from './ChartEmbed.jsx'

export default function ENSOChart() {
  return (
    <section id="enso" className="section enso">
      <div className="section-head reveal-on-scroll">
        <p className="eyebrow">03 / ENSO</p>
        <h2>
          ENSO swings between
          <br />
          El Niño and La Niña.
        </h2>
        <p className="subtitle">Annual Oceanic Niño Index (ONI), 2000–2025</p>
        <p>
          ENSO is a major source of year-to-year climate variability across the Pacific. The question is whether these two SST patterns respond to it in the same way.
        </p>
      </div>
      <ChartEmbed
        url={DATAWRAPPER_ONI_URL}
        fallback={LOCAL_CHARTS.oni}
        title="ENSO swings between El Niño and La Niña"
      />
    </section>
  )
}
