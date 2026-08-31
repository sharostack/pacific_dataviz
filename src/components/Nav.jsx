import { useEffect, useState } from 'react'
import { NAV_ITEMS } from '../config.js'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        Pacific <span>/ 26</span>
      </a>
      <button
        className="menu"
        type="button"
        aria-expanded={open}
        aria-controls="navlinks"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? 'Close' : 'Explore'}
      </button>
      <nav id="navlinks" className={open ? 'open' : ''} aria-label="Story sections">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={active === item.href.slice(1) ? 'active' : ''}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
