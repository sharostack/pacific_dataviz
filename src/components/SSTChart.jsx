import { DATAWRAPPER_SST_URL, LOCAL_CHARTS } from '../config.js'
import ChartEmbed from './ChartEmbed.jsx'

export default function SSTChart() {
  return (
    <section id="patterns" className="section dark chart-section">
      <div className="chart-title reveal-on-scroll">
        <p className="eyebrow">02 / The first discovery</p>
        <h2>
          Two Pacific regions,
          <br />
          <em>two very different</em> SST patterns.
        </h2>
      </div>
      <ChartEmbed
        url={DATAWRAPPER_SST_URL}
        fallback={LOCAL_CHARTS.sst}
        title="Two Pacific regions, two very different SST patterns"
      />
      <p className="chart-caption">
        The equatorial/central group shows larger, sharper swings, while the southern/western group is generally smoother. Their paths repeatedly diverge.
      </p>
    </section>
  )
}
