import { GROUPS } from '../config.js'
import PacificDiagram from './PacificDiagram.jsx'

function GroupCard({ group }) {
  return (
    <article className={`group-card ${group.id}`}>
      <p className="eyebrow">{group.region}</p>
      <h3>{group.countries.join(' · ')}</h3>
    </article>
  )
}

export default function GroupIntro() {
  return (
    <section id="groups" className="section groups">
      <div className="section-head reveal-on-scroll">
        <p className="eyebrow">01 / The countries</p>
        <h2>Seven islands, two regional patterns.</h2>
        <p>
          Countries within each group show very strong similarities in their year-to-year SST anomaly patterns, while the two groups move differently.
        </p>
      </div>
      <div className="group-grid reveal-on-scroll">
        <PacificDiagram />
        <div className="group-list">
          <GroupCard group={GROUPS.central} />
          <GroupCard group={GROUPS.southern} />
        </div>
      </div>
    </section>
  )
}
