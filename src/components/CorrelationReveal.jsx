import { DATAWRAPPER_G1_URL, DATAWRAPPER_G2_URL, GROUPS, LOCAL_CHARTS } from '../config.js'
import ChartEmbed from './ChartEmbed.jsx'

function CorrelationPanel({ group, url, fallback }) {
  return (
    <article className={`correlation ${group.id}-rel reveal-on-scroll`}>
      <p className="eyebrow">{group.region}</p>
      <h3>{group.countries.join(' · ')}</h3>
      <p className="r-value" aria-label={`Pearson r equals ${group.rDisplay}`}>
        r = {group.rDisplay}
      </p>
      <p className="relation">{group.relationship}</p>
      <ChartEmbed url={url} fallback={fallback} title={group.scatterTitle} className="small-chart" height={360} />
    </article>
  )
}

export default function CorrelationReveal() {
  return (
    <section id="reveal" className="section reveal">
      <div className="reveal-heading reveal-on-scroll">
        <p className="eyebrow">04 / The reveal</p>
        <h2>
          Same ENSO cycle.
          <br />
          <em>Opposite regional</em> relationships.
        </h2>
      </div>
      <div className="correlation-grid">
        <CorrelationPanel group={GROUPS.southern} url={DATAWRAPPER_G1_URL} fallback={LOCAL_CHARTS.southern} />
        <CorrelationPanel group={GROUPS.central} url={DATAWRAPPER_G2_URL} fallback={LOCAL_CHARTS.central} />
      </div>
    </section>
  )
}
