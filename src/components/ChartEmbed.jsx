import { useState } from 'react'
import { isPlaceholder } from '../lib/format.js'

export default function ChartEmbed({ url, fallback, title, className = '', height = 560 }) {
  const [failed, setFailed] = useState(false)
  const live = !isPlaceholder(url)

  if (live) {
    return (
      <div className={`chart-frame ${className}`}>
        <iframe title={title} src={url} loading="lazy" allowFullScreen style={{ height }} />
      </div>
    )
  }

  if (fallback && !failed) {
    return (
      <figure className={`chart-frame ${className}`}>
        <img src={fallback} alt={title} onError={() => setFailed(true)} />
        <figcaption className="embed-note">
          Chart preview. Add the Datawrapper URL in <code>src/config.js</code> for the interactive embed.
        </figcaption>
      </figure>
    )
  }

  return (
    <div className={`chart-frame placeholder ${className}`} role="img" aria-label={`${title} — embed pending`}>
      <div className="placeholder-inner" style={{ minHeight: height * 0.55 }}>
        <p className="placeholder-kicker">Datawrapper embed</p>
        <p className="placeholder-title">{title}</p>
        <p className="placeholder-hint">
          Set the matching URL in <code>src/config.js</code>. The story works without it.
        </p>
      </div>
    </div>
  )
}
