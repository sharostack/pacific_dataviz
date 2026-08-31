import { ONI_DATA_SOURCE, SST_DATA_SOURCE } from '../config.js'

const POINTS = [
  'Study period: 2000–2025',
  'Seven Pacific island countries',
  'Group averages calculated from country SST anomaly values',
  'Linear time trends fitted separately to each group',
  'Detrended values = observed group SST anomaly minus fitted linear trend',
  'Pearson correlation calculated between detrended SST anomaly and annual ONI',
  'Annual ONI in this project is the annual value calculated from the seasonal ONI data used in the analysis. It is not presented as the official standard ONI construction.',
]

export default function Methodology() {
  return (
    <section id="method" className="section methodology">
      <p className="eyebrow">09 / Methodology & sources</p>
      <div className="method-grid">
        <h2>
          How this story
          <br />
          was measured.
        </h2>
        <div>
          <ul>
            {POINTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="sources">
            SST data source: <span>{SST_DATA_SOURCE}</span>
            <br />
            ONI data source: <span>{ONI_DATA_SOURCE}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
