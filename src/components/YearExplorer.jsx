import { useMemo, useState } from 'react'
import { NOTABLE_YEARS, YEARS } from '../config.js'
import { formatAnomaly } from '../lib/format.js'

function pathFrom(values, x, y) {
  return values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(v)}`).join(' ')
}

export default function YearExplorer() {
  const [index, setIndex] = useState(YEARS.findIndex((d) => d.year === 2015))
  const row = YEARS[index]
  const notable = NOTABLE_YEARS.includes(row.year)

  const chart = useMemo(() => {
    const w = 640
    const h = 220
    const pad = { t: 16, r: 12, b: 28, l: 36 }
    const innerW = w - pad.l - pad.r
    const innerH = h - pad.t - pad.b
    const ymin = -1.2
    const ymax = 1.6
    const x = (i) => pad.l + (i / (YEARS.length - 1)) * innerW
    const y = (v) => pad.t + ((ymax - v) / (ymax - ymin)) * innerH
    return { w, h, pad, x, y, south: pathFrom(YEARS.map((d) => d.south), x, y), central: pathFrom(YEARS.map((d) => d.central), x, y), oni: pathFrom(YEARS.map((d) => d.oni), x, y) }
  }, [])

  return (
    <section id="explore" className="section explorer">
      <div className="section-head reveal-on-scroll">
        <p className="eyebrow">07 / Year explorer</p>
        <h2>
          Follow the years
          <br />
          where the paths split.
        </h2>
        <p>
          Select a year to compare the two regional SST averages with annual ONI. 2015 and 2022 are especially striking contrasts in this record; they are highlighted as pattern examples, not as proof of a cause.
        </p>
      </div>

      <div className="year-layout">
        <div className="year-readout">
          <p className="year-label">
            Selected year
            {notable && <span>Notable contrast</span>}
          </p>
          <p className="year-num">{row.year}</p>
          <dl className="values">
            <div>
              <dt>
                <i className="dot south" /> Southern / Western SST
              </dt>
              <dd>{formatAnomaly(row.south)} °C</dd>
            </div>
            <div>
              <dt>
                <i className="dot central" /> Central / Equatorial SST
              </dt>
              <dd>{formatAnomaly(row.central)} °C</dd>
            </div>
            <div>
              <dt>
                <i className={row.oni >= 0 ? 'dot warm' : 'dot cool'} /> Annual ONI
              </dt>
              <dd>{formatAnomaly(row.oni)}</dd>
            </div>
          </dl>
        </div>

        <div className="year-chart">
          <svg viewBox={`0 0 ${chart.w} ${chart.h}`} role="img" aria-label="Regional SST anomalies and annual ONI from 2000 to 2025">
            <line x1={chart.pad.l} y1={chart.y(0)} x2={chart.w - chart.pad.r} y2={chart.y(0)} className="zero" />
            <path d={chart.south} className="line south" />
            <path d={chart.central} className="line central" />
            <path d={chart.oni} className="line oni" />
            {YEARS.map((d, i) => (
              <g key={d.year}>
                <rect
                  x={chart.x(i) - 10}
                  y={chart.pad.t}
                  width="20"
                  height={chart.h - chart.pad.t - chart.pad.b}
                  className={`hit ${i === index ? 'active' : ''} ${NOTABLE_YEARS.includes(d.year) ? 'notable' : ''}`}
                  onMouseEnter={() => setIndex(i)}
                  onFocus={() => setIndex(i)}
                  tabIndex={0}
                  role="button"
                  aria-label={`${d.year}: southern ${formatAnomaly(d.south)}, central ${formatAnomaly(d.central)}, ONI ${formatAnomaly(d.oni)}`}
                />
                {i === index && (
                  <>
                    <line x1={chart.x(i)} y1={chart.pad.t} x2={chart.x(i)} y2={chart.h - chart.pad.b} className="guide" />
                    <circle cx={chart.x(i)} cy={chart.y(d.south)} r="4" className="mark south" />
                    <circle cx={chart.x(i)} cy={chart.y(d.central)} r="4" className="mark central" />
                    <circle cx={chart.x(i)} cy={chart.y(d.oni)} r="4" className="mark oni" />
                  </>
                )}
              </g>
            ))}
            <text x={chart.pad.l} y={chart.h - 6} className="axis">2000</text>
            <text x={chart.w - chart.pad.r} y={chart.h - 6} className="axis end">2025</text>
          </svg>
          <p className="chart-legend">
            <span><i className="dot south" /> Southern / Western</span>
            <span><i className="dot central" /> Central / Equatorial</span>
            <span><i className="dot oni" /> Annual ONI</span>
          </p>
          <label className="slider-wrap">
            <span className="visually-hidden">Select year</span>
            <input
              type="range"
              min="0"
              max={YEARS.length - 1}
              value={index}
              onChange={(e) => setIndex(Number(e.target.value))}
              aria-valuetext={String(row.year)}
            />
          </label>
          <p className="year-jumps">
            {NOTABLE_YEARS.map((year) => (
              <button
                key={year}
                type="button"
                className={row.year === year ? 'active' : ''}
                onClick={() => setIndex(YEARS.findIndex((d) => d.year === year))}
              >
                Jump to {year}
              </button>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
