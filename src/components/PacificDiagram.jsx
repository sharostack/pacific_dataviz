import { useState } from 'react'
import { GROUPS } from '../config.js'
import { PACIFIC_MAP as MAP } from '../data/pacificMap.js'

const GROUP_COPY = {
  central: GROUPS.central.region,
  southern: GROUPS.southern.region,
}

export default function PacificDiagram() {
  const [focus, setFocus] = useState(null)
  const [tip, setTip] = useState(null)

  const focused = MAP.countries.find((c) => c.id === focus)

  function showCountry(country, event) {
    setFocus(country.id)
    const frame = event.currentTarget.ownerSVGElement?.parentElement
    if (!frame) return
    const rect = frame.getBoundingClientRect()
    const hasPointer = event.clientX > 0 || event.clientY > 0
    setTip({
      name: country.name,
      group: GROUP_COPY[country.group],
      x: hasPointer
        ? ((event.clientX - rect.left) / rect.width) * 100
        : (country.x / MAP.width) * 100,
      y: hasPointer
        ? ((event.clientY - rect.top) / rect.height) * 100
        : (country.y / MAP.height) * 100,
    })
  }

  function hideCountry() {
    setFocus(null)
    setTip(null)
  }

  return (
    <figure className="pacific-map">
      <div className="pacific-map-frame">
        <svg
          viewBox={MAP.viewBox}
          role="img"
          aria-labelledby="pacific-map-title pacific-map-desc"
          onPointerLeave={hideCountry}
        >
          <title id="pacific-map-title">
            Map of seven Pacific island countries and territories in this study
          </title>
          <desc id="pacific-map-desc">
            Geographic map of the central and southwestern Pacific. Kiribati, Nauru,
            Tokelau and Tuvalu are shown as one analytical group. Fiji, Tonga and
            Vanuatu are shown as another. These groups are used in this study and
            are not official geographic classifications.
          </desc>
          <defs>
            <clipPath id="pacific-clip">
              <rect width={MAP.width} height={MAP.height} />
            </clipPath>
          </defs>
          <g clipPath="url(#pacific-clip)">
            <rect width={MAP.width} height={MAP.height} className="map-ocean" />
            {MAP.parallels.map((line) => (
              <path key={line.label} d={line.d} className="map-graticule" />
            ))}
            {MAP.meridians.map((line) => (
              <path key={line.label} d={line.d} className="map-graticule" />
            ))}
            <path d={MAP.context} className={`map-context ${focus ? 'recede' : ''}`} />
            {MAP.contextLabels.map((label) => (
              <text
                key={label.name}
                x={label.x}
                y={label.y}
                className={`map-context-label ${focus ? 'recede' : ''}`}
                textAnchor="middle"
              >
                {label.name}
              </text>
            ))}
            {MAP.parallels.map((line) => (
              <text key={`p-${line.label}`} x={line.x} y={line.y - 8} className="map-grid-label">
                {line.label}
              </text>
            ))}
            {MAP.meridians.map((line) => (
              <text
                key={`m-${line.label}`}
                x={line.x + 8}
                y={line.y}
                className="map-grid-label"
              >
                {line.label}
              </text>
            ))}

            {MAP.countries.map((country) => {
              const state = countryState(country, focus)
              return (
                <g
                  key={country.id}
                  className={`map-country ${country.group} ${state}`}
                  tabIndex={0}
                  role="button"
                  aria-pressed={focus === country.id}
                  aria-label={`${country.name}, ${GROUP_COPY[country.group]}`}
                  onPointerEnter={(e) => showCountry(country, e)}
                  onPointerLeave={hideCountry}
                  onFocus={(e) => showCountry(country, e)}
                  onBlur={hideCountry}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      showCountry(country, e)
                    }
                    if (e.key === 'Escape') hideCountry()
                  }}
                >
                  <circle className="map-hit" cx={country.x} cy={country.y} r={28} />
                  {country.dots.map((dot) => (
                    <circle key={`${dot.x}-${dot.y}`} className="map-hit" cx={dot.x} cy={dot.y} r={16} />
                  ))}
                  {country.path ? <path d={country.path} className="map-land" /> : null}
                  {country.dots.map((dot) => (
                    <circle
                      key={`d-${dot.x}-${dot.y}`}
                      className="map-dot"
                      cx={dot.x}
                      cy={dot.y}
                      r={country.dots.length === 1 ? 5.2 : 3.4}
                    />
                  ))}
                  <text
                    className="map-name"
                    x={country.x + country.labelDx}
                    y={country.y + country.labelDy}
                    textAnchor={country.anchor}
                  >
                    {country.name}
                  </text>
                </g>
              )
            })}
          </g>
        </svg>
        {tip ? (
          <div
            className="map-tooltip"
            style={{
              left: `${Math.min(86, Math.max(4, tip.x))}%`,
              top: `${Math.min(82, Math.max(6, tip.y))}%`,
            }}
            role="status"
          >
            <strong>{tip.name}</strong>
            <span>{tip.group}</span>
          </div>
        ) : null}
      </div>
      <figcaption>
        <div className="map-legend" aria-label="Analytical groups used in this study">
          <p className="map-legend-title">Analytical groups used in this study</p>
          <ul>
            <li>
              <span className="swatch central" />
              {GROUPS.central.region}
              <em>{GROUPS.central.countries.join(', ')}</em>
            </li>
            <li>
              <span className="swatch southern" />
              {GROUPS.southern.region}
              <em>{GROUPS.southern.countries.join(', ')}</em>
            </li>
          </ul>
        </div>
        <p className="map-note">
          Locations follow geography. The two groups are an analytical grouping for this
          study, not official regions.
          {focused ? (
            <span>
              {' '}
              {focused.name}: {GROUP_COPY[focused.group]}.
            </span>
          ) : (
            <span> Hover or tap a highlighted country to see its group.</span>
          )}
        </p>
      </figcaption>
    </figure>
  )
}

function countryState(country, focus) {
  if (!focus) return 'idle'
  if (country.id === focus) return 'active'
  const focused = MAP.countries.find((c) => c.id === focus)
  if (focused && country.group === focused.group) return 'mate'
  return 'dim'
}
