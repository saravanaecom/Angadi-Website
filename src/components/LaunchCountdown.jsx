import { useEffect, useRef, useState } from 'react'
import { Bell } from 'lucide-react'
import '../styles/launch.css'

// Fixed launch instant: 12 December 2026, 8:00 AM India Standard Time.
export const LAUNCH_AT = Date.parse('2026-12-12T08:00:00+05:30')
const secondsUntilLaunch = () => Math.max(0, Math.ceil((LAUNCH_AT - Date.now()) / 1000))

function HangingOffer({ premium = false }) {
  return (
    <aside className={`launch-offer launch-offer--${premium ? 'right' : 'left'}`}>
      <span className="launch-chain launch-chain--left" aria-hidden="true" />
      <span className="launch-chain launch-chain--right" aria-hidden="true" />
      <div className="launch-bell" aria-hidden="true"><span>୨୧</span><Bell fill="currentColor" /></div>
      <div className="launch-sign">
        <p>— Launch Offer —</p>
        {premium ? <h2>Premium <br />Package<strong>50% OFF</strong></h2> : <h2>Offline <br />Lifetime <br />Free Billing <br />Software</h2>}
      </div>
    </aside>
  )
}

export function HomeLaunchOffers({ preview = false }) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null
  return <div className="launch-home-offers">
    <HangingOffer />
    <HangingOffer premium />
    {!preview && <button className="launch-offers-dismiss" onClick={() => setDismissed(true)} aria-label="Hide launch offers">×</button>}
  </div>
}

export function HomeCelebration() {
  return <div className="launch-celebration" aria-hidden="true">
    <div className="launch-confetti launch-confetti--inside">
      {Array.from({ length: 64 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--delay': `${-(i % 13) * .29}s`, '--turn': `${i * 29}deg`, '--fall': '115vh' }} />)}
    </div>
  </div>
}

export default function LaunchCountdown({ onReveal }) {
  const screen = useRef(null)
  const [remaining, setRemaining] = useState(secondsUntilLaunch)
  const [phase, setPhase] = useState('countdown')

  useEffect(() => {
    const root = screen.current
    const stage = root.querySelector('.launch-stage')
    const ribbon = root.querySelector('.launch-ribbon')
    const measure = () => {
      if (!stage.offsetHeight) return
      root.style.setProperty('--ribbon-y', `${ribbon.offsetTop}px`)
      root.style.setProperty('--door-height', `${stage.offsetHeight}px`)
      root.style.setProperty('--mobile-offer-top', `${root.querySelector('.launch-heading').getBoundingClientRect().bottom - root.getBoundingClientRect().top + 8}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    observer.observe(root.querySelector('.launch-heading'))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const update = () => {
      const seconds = secondsUntilLaunch()
      setRemaining(seconds)
      if (seconds === 0) {
        setPhase('fountains')
        clearInterval(interval)
        document.removeEventListener('visibilitychange', update)
      }
    }
    const interval = setInterval(update, 200)
    document.addEventListener('visibilitychange', update)
    update()
    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  useEffect(() => {
    if (phase === 'countdown') return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (phase === 'celebrating') {
      onReveal()
      return
    }
    const next = { fountains: 'cutting', cutting: 'opening', opening: 'celebrating' }
    const duration = { fountains: 1800, cutting: 1800, opening: 5000 }
    const timeout = setTimeout(() => {
      setPhase(next[phase])
    }, reducedMotion ? 150 : duration[phase])
    return () => clearTimeout(timeout)
  }, [phase, onReveal])

  const values = [Math.floor(remaining / 3600), Math.floor(remaining / 60) % 60, remaining % 60]
  return (
    <section ref={screen} className={`launch-screen launch-screen--${phase}`} aria-label="Angadi grand opening">
      <div className="launch-golden-glow" aria-hidden="true" />
      <div className="launch-door-scene">
        {['left', 'right'].map(side => <div key={side} className={`launch-door launch-door--${side}`}>
          <span aria-hidden="true" />
          <HangingOffer premium={side === 'right'} />
          <div className={`launch-door-ribbon launch-ribbon-half launch-ribbon-half--${side}`} aria-hidden="true">Grand Opening</div>
        </div>)}
      </div>
      {phase !== 'celebrating' && <div className="launch-fountains" aria-hidden="true">
        {Array.from({ length: 6 }, (_, burst) => <div className={`launch-firework launch-firework--${burst % 2 ? 'right' : 'left'}`} key={burst} style={{ top: `${18 + Math.floor(burst / 2) * 29}%`, '--burst-delay': `${-burst * .55}s` }}>
          {Array.from({ length: 16 }, (_, ray) => <i key={ray} style={{ '--burst-x': `${Math.cos(ray * Math.PI / 8) * 70}px`, '--burst-y': `${Math.sin(ray * Math.PI / 8) * 70}px`, '--ray-angle': `${ray * 22.5}deg` }} />)}
        </div>)}
        {['left', 'right'].map(side => <div key={side} className={`launch-fountain launch-fountain--${side}`}>
          {Array.from({ length: 64 }, (_, i) => <i key={i} style={{ '--spray': `${((i * 17) % 220) - 110}px`, '--rise': `${35 + (i * 13) % 55}vh`, '--spark-delay': `${-(i % 12) * .14}s`, '--spark-duration': `${1.1 + (i % 5) * .16}s` }} />)}
          <span className="launch-fountain-base" />
        </div>)}
      </div>}
      {phase === 'opening' && <><HomeCelebration /><div className="launch-offers-preview" aria-hidden="true"><HomeLaunchOffers preview /></div></>}
      <div className="launch-stage">
        <div className="launch-confetti" aria-hidden="true">
          {Array.from({ length: 32 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--delay': `${(i % 7) * .13}s`, '--turn': `${i * 29}deg`, '--fall': `${65 + (i % 4) * 10}vh` }} />)}
        </div>
        <header className="launch-heading">
          <div className="launch-brand-row">
            <span className="launch-beta">Beta Version</span>
            <img src="/images/angadi-logo-180.webp" width="180" height="99" alt="Angadi Billing Software" fetchPriority="high" />
            <span className="launch-beta" aria-hidden="true">Beta Version</span>
          </div>
          <p className="launch-eyebrow">We are going live</p>
          <h1>{phase === 'countdown' ? 'A new beginning.' : 'Grand Opening!'}</h1>
          <p className="launch-subtitle">Our grand opening starts in</p>
          <p className="launch-date"><span>Launch Date: 12-12-2026</span><span>Time: 8.00 AM (IST)</span></p>
          <div className="launch-timer" role="timer" aria-label={`${values[0]} hours, ${values[1]} minutes, ${values[2]} seconds remaining`}>
            {values.map((value, i) => <div className="launch-time" key={i}><strong>{String(value).padStart(2, '0')}</strong><span>{['Hours', 'Minutes', 'Seconds'][i]}</span></div>)}
          </div>
        </header>
        <div className="launch-ribbon" aria-hidden="true">
          {phase === 'cutting' && <div className="launch-cut-burst">{Array.from({ length: 20 }, (_, i) => <i key={i} style={{ '--ray': `${i * 18}deg` }} />)}</div>}
          <span className="launch-seal" />
          <svg className="launch-scissors" viewBox="0 0 140 140">
            <g className="launch-blade launch-blade--one"><path d="M70 70 12 9Q12 42 63 77Z" fill="#e5e8e6" stroke="#9b9f9b" /><path d="M70 70 103 105" stroke="#bb821c" strokeWidth="9" /><ellipse cx="111" cy="116" rx="17" ry="12" fill="none" stroke="#d3a12d" strokeWidth="7" /></g>
            <g className="launch-blade launch-blade--two"><path d="M70 70 12 9Q42 12 77 63Z" fill="#fafbf8" stroke="#9b9f9b" /><path d="M70 70 103 105" stroke="#bb821c" strokeWidth="9" /><ellipse cx="111" cy="116" rx="17" ry="12" fill="none" stroke="#d3a12d" strokeWidth="7" /></g>
            <circle cx="70" cy="70" r="6" fill="#a97818" stroke="#ffe6a3" />
          </svg>
        </div>
        <p className="launch-status" role="status">{phase !== 'countdown' ? 'Welcome to Angadi! Opening the website.' : ''}</p>
      </div>
    </section>
  )
}
