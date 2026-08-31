import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import GroupIntro from './components/GroupIntro.jsx'
import SSTChart from './components/SSTChart.jsx'
import ENSOChart from './components/ENSOChart.jsx'
import CorrelationReveal from './components/CorrelationReveal.jsx'
import DetrendingExplainer from './components/DetrendingExplainer.jsx'
import YearExplorer from './components/YearExplorer.jsx'
import Conclusion from './components/Conclusion.jsx'
import Methodology from './components/Methodology.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip" href="#top">
        Skip to story
      </a>
      <Nav />
      <main id="top">
        <Hero />
        <GroupIntro />
        <SSTChart />
        <ENSOChart />
        <CorrelationReveal />
        <DetrendingExplainer />
        <YearExplorer />
        <Conclusion />
        <Methodology />
      </main>
      <Footer />
    </>
  )
}
