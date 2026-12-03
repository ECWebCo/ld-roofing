import { useState, useEffect, useRef, useCallback, createContext, useContext } from 'react'
import { Link } from 'react-router-dom'
import {
  NAVY, ORANGE, OFF, MUTED, BORDER, WHITE,
  PHONE_HOUSTON, PHONE_DALLAS, EMAIL, RATING, WORK_VIDEO, WORK_POSTER,
} from './ui/theme'
import { useReveal, Counter, Stars, useModals } from './ui/primitives'
import laneFamilyImg from './lane-family.png'
import wolfFamilyImg from './wolf-family.png'
import { SERVICES } from './data/services'
import { ROOF_TYPES } from './data/roofTypes'
import { REVIEWS, STATS, GALLERY, PROCESS } from './data/content'
import { LOCATIONS, citiesByMetro, placeName } from './data/locations'

const SERIF = "'Source Serif 4',serif"
const INK = '#4B5563'

// ─── Which division is the visitor near? ─────────────────────────────────────
// One switch (in the hero) that the rest of the page follows: who to call,
// which family is highlighted, and which cities are listed first.
const TEAMS = {
  houston: {
    key:'houston', label:'Houston', area:'Greater Houston', first:'Lane', names:'Lane & Dana Pauly', phone:PHONE_HOUSTON, img:laneFamilyImg,
    hero:'Lane and Dana Pauly run our Houston division, and Lane personally oversees every job from the first inspection to the final walkthrough.',
    desc:'Lane and Dana founded LD Roofing to be the company they would want working on their own home. Lane personally oversees every Houston job, from the first inspection to the final walkthrough.',
  },
  dallas: {
    key:'dallas', label:'Dallas-Fort Worth', area:'Dallas-Fort Worth', first:'Robert', names:'Robert & Loren Wolf', phone:PHONE_DALLAS, img:wolfFamilyImg,
    hero:'Robert and Loren Wolf run our Dallas-Fort Worth division with the same family standard: clear communication and clean, lasting work.',
    desc:'Robert and Loren Wolf bring the same family-first values to DFW. Their team handles both residential and commercial roofing, and they have built their name on communication and clean, lasting work.',
  },
}
// Outside the home page there is no switch, so nothing is marked as "near".
const MetroContext = createContext({ metro:null, setMetro:() => {}, team:TEAMS.houston })
export const useMetro = () => useContext(MetroContext)
export function MetroProvider({ children }) {
  const [metro, setMetroState] = useState('houston')
  useEffect(() => {
    try { const saved = localStorage.getItem('ld-metro'); if (saved === 'dallas' || saved === 'houston') setMetroState(saved) } catch { /* storage unavailable */ }
  }, [])
  const setMetro = useCallback(m => {
    setMetroState(m)
    try { localStorage.setItem('ld-metro', m) } catch { /* storage unavailable */ }
  }, [])
  return <MetroContext.Provider value={{ metro, setMetro, team:TEAMS[metro] }}>{children}</MetroContext.Provider>
}

function MetroSwitch({ light = false }) {
  const { metro, setMetro } = useMetro()
  return (
    <div className={`ld-seg ${light ? 'ld-seg--light' : ''}`} role="group" aria-label="Choose your area">
      {Object.values(TEAMS).map(t => (
        <button key={t.key} type="button" aria-pressed={metro === t.key} onClick={() => setMetro(t.key)}>{t.label}</button>
      ))}
    </div>
  )
}

// ─── Small shared pieces ─────────────────────────────────────────────────────
const Arrow = ({ size = 16, dir = 'right' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" style={dir === 'left' ? { transform:'rotate(180deg)' } : undefined}>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>
)
function GoogleG({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/>
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/>
      <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z"/>
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"/>
    </svg>
  )
}
function Heading({ label, children, lede, light = false, style }) {
  return (
    <div style={style}>
      {label && <div className="ld-label">{label}</div>}
      <h2 className="ld-h2" style={light ? { color:WHITE } : undefined}>{children}</h2>
      {lede && <p className="ld-lede" style={light ? { color:'rgba(255,255,255,0.72)' } : undefined}>{lede}</p>}
    </div>
  )
}

// ─── Hero ────────────────────────────────────────────────────────────────────
const HERO_SLIDES = [
  { src:'/photos/hero-roof-1.jpg', alt:'New shingle roof with dormers on a two-story home, photographed from our drone', pos:'60% 50%' },
  { src:'/photos/hero-roof-2.jpg', alt:'New hip roof on a single-story ranch home, photographed from our drone', pos:'50% 60%' },
  { src:'/photos/hero-roof-3.jpg', alt:'Finished charcoal roof replacement on a courtyard ranch home', pos:'50% 50%' },
]

export function Hero() {
  const { openSchedule } = useModals()
  const { team } = useMetro()
  const [slide, setSlide] = useState(0)
  const [more, setMore] = useState(false)      // load slides 2 and 3 after first paint
  const [auto, setAuto] = useState(true)
  useEffect(() => { const t = setTimeout(() => setMore(true), 2500); return () => clearTimeout(t) }, [])
  useEffect(() => {
    if (!auto || !more) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 7500)
    return () => clearInterval(t)
  }, [auto, more])

  return (
    <section className="ld-hero">
      {HERO_SLIDES.map((s, i) => (i === 0 || more) && (
        <img key={s.src} src={s.src} alt={i === slide ? s.alt : ''} className={`ld-hero-img ${i === slide ? 'is-on' : ''}`}
          style={{ objectPosition:s.pos }} fetchpriority={i === 0 ? 'high' : undefined} />
      ))}
      {/* Neutral shadow only where the words sit, so the photo keeps its true color */}
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(98deg, rgba(10,12,16,0.80) 0%, rgba(10,12,16,0.55) 34%, rgba(10,12,16,0.12) 66%, rgba(10,12,16,0) 100%)' }}/>
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(10,12,16,0.55) 0%, rgba(10,12,16,0) 30%)' }}/>

      <div style={{ position:'relative', maxWidth:1248, margin:'0 auto', padding:'176px 48px 104px', width:'100%' }} className="ld-hero-pad">
        <div className="ld-hero-grid">
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:12, flexWrap:'wrap', marginBottom:26 }}>
              <span style={{ fontSize:13.5, fontWeight:600, color:'rgba(255,255,255,0.85)' }}>I’m near</span>
              <MetroSwitch/>
            </div>
            <h1 style={{ fontFamily:SERIF, fontWeight:600, fontSize:'clamp(42px,5.6vw,78px)', color:WHITE, lineHeight:1.02, letterSpacing:'-0.025em', marginBottom:24, textShadow:'0 2px 30px rgba(0,0,0,0.35)' }}>
              Honest roofing from <em style={{ fontWeight:400 }}>two Texas families.</em>
            </h1>
            <p style={{ fontSize:18, color:'rgba(255,255,255,0.92)', lineHeight:1.7, marginBottom:34, maxWidth:520, textShadow:'0 1px 16px rgba(0,0,0,0.5)' }}>
              {team.hero} Free inspections, straight answers, and roofs built for Texas hail and heat.
            </p>
            <div style={{ display:'flex', gap:12, flexWrap:'wrap', marginBottom:34 }}>
              <button type="button" className="ld-pill ld-pill--orange" onClick={openSchedule}>Book a free inspection <Arrow/></button>
              <a className="ld-pill ld-pill--glass" href={`tel:${team.phone}`}><PhoneIcon/> Call {team.first} {team.phone}</a>
            </div>
            <a href="https://www.google.com/search?q=LD+Roofing+%26+Exteriors+reviews" target="_blank" rel="noreferrer"
              style={{ display:'inline-flex', alignItems:'center', gap:10, flexWrap:'wrap', textDecoration:'none', fontSize:14, color:'rgba(255,255,255,0.9)' }}>
              <span style={{ display:'inline-flex', background:WHITE, borderRadius:'50%', padding:5 }}><GoogleG size={16}/></span>
              <strong style={{ color:WHITE }}>{RATING.value}</strong><Stars/>
              <span>{RATING.count} Google reviews</span>
              <span style={{ opacity:0.5 }}>·</span><span>BBB A+</span>
              <span style={{ opacity:0.5 }}>·</span><span>Fully insured</span>
            </a>
          </div>
          <RoofCheck/>
        </div>
      </div>

      <div style={{ position:'absolute', left:0, right:0, bottom:26, display:'flex', justifyContent:'center', alignItems:'center', gap:8 }}>
        {HERO_SLIDES.map((s, i) => (
          <button key={i} type="button" className="ld-dot" aria-label={`Show photo ${i + 1} of ${HERO_SLIDES.length}`} aria-current={i === slide}
            onClick={() => { setMore(true); setSlide(i); setAuto(false) }}/>
        ))}
      </div>
      <style>{`@media(max-width:768px){.ld-hero-pad{padding:150px 20px 84px!important}}`}</style>
    </section>
  )
}

// ─── Roof check: pick your situation, get a straight answer, book ────────────
const SITUATIONS = [
  { key:'leak', label:'It’s leaking', service:'Roof Leak Repair',
    advice:'Most leaks start at flashing, a pipe boot, or a valley, and most can be repaired without replacing the roof. We find the real entry point first, then fix that.' },
  { key:'storm', label:'A storm just came through', service:'Storm & Hail Damage',
    advice:'Hail and wind damage is often invisible from the ground. We document it with photos so you know whether an insurance claim makes sense before you file one.' },
  { key:'old', label:'It’s getting old', service:'Free Roof Inspection',
    advice:'Age alone does not mean you need a new roof. We will tell you honestly how the roof is holding up and whether a repair would buy you more time.' },
  { key:'sale', label:'I’m buying or selling', service:'Free Roof Inspection',
    advice:'A photo-documented inspection before closing shows both sides exactly where the roof stands, so nobody is guessing at the table.' },
  { key:'commercial', label:'It’s a commercial property', service:'Commercial Roofing',
    advice:'Flat and low-slope roofs fail differently than shingles. We install and repair TPO, modified bitumen, rubber, and metal systems.' },
]

function RoofCheck() {
  const { team } = useMetro()
  const [pick, setPick] = useState(null)
  const [form, setForm] = useState({ name:'', email:'', address:'' })
  const [sent, setSent] = useState(false)
  const set = k => e => setForm(f => ({ ...f, [k]:e.target.value }))
  const ready = form.name.trim() && form.email.trim()
  const submit = e => {
    e.preventDefault()
    if (!ready) return
    const body = [`Name: ${form.name}`, `Email: ${form.email}`, `Address: ${form.address}`, `Area: ${team.area}`, `Situation: ${pick.label}`, `Service: ${pick.service}`].join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Free Roof Inspection Request')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <div className="ld-check">
      {sent ? (
        <div style={{ textAlign:'center', padding:'28px 8px' }}>
          <div style={{ width:54, height:54, borderRadius:'50%', background:OFF, color:ORANGE, display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ fontFamily:SERIF, fontSize:24, color:NAVY, marginBottom:8 }}>Request sent</div>
          <p style={{ fontSize:15, color:INK, lineHeight:1.65 }}>{team.first} or someone on the {team.label} team will be in touch within 24 hours to set up your free inspection.</p>
        </div>
      ) : !pick ? (
        <>
          <div style={{ fontSize:13.5, fontWeight:600, color:ORANGE, marginBottom:8 }}>Start here</div>
          <div style={{ fontFamily:SERIF, fontSize:26, lineHeight:1.15, color:NAVY, marginBottom:18, letterSpacing:'-0.01em' }}>What’s going on with your roof?</div>
          {SITUATIONS.map(s => (
            <button key={s.key} type="button" className="ld-opt" onClick={() => setPick(s)}>{s.label}<Arrow/></button>
          ))}
          <p style={{ fontSize:13, color:MUTED, marginTop:10 }}>Pick one for a straight answer. No sales pitch.</p>
        </>
      ) : (
        <form onSubmit={submit}>
          <button type="button" onClick={() => setPick(null)} style={{ display:'inline-flex', alignItems:'center', gap:6, background:'none', border:'none', padding:0, font:"600 13.5px 'Barlow',sans-serif", color:MUTED, cursor:'pointer', marginBottom:12 }}>
            <Arrow size={14} dir="left"/> Back
          </button>
          <div style={{ fontFamily:SERIF, fontSize:24, lineHeight:1.15, color:NAVY, marginBottom:12 }}>{pick.label}</div>
          <p style={{ fontSize:14.5, color:INK, lineHeight:1.65, background:OFF, borderRadius:14, padding:'14px 16px', marginBottom:16 }}>{pick.advice}</p>
          <input className="ld-field" placeholder="Full name" autoComplete="name" aria-label="Full name" value={form.name} onChange={set('name')}/>
          <input className="ld-field" type="email" placeholder="Email address" autoComplete="email" aria-label="Email address" value={form.email} onChange={set('email')}/>
          <input className="ld-field" placeholder="Property address (optional)" autoComplete="street-address" aria-label="Property address" value={form.address} onChange={set('address')}/>
          <button type="submit" className="ld-pill ld-pill--orange" disabled={!ready} style={{ width:'100%', marginTop:4, opacity: ready ? 1 : 0.55, cursor: ready ? 'pointer' : 'not-allowed' }}>Request my free inspection <Arrow/></button>
          <p style={{ fontSize:13, color:MUTED, marginTop:12, textAlign:'center' }}>Or call {team.first} at <a href={`tel:${team.phone}`} style={{ color:NAVY, fontWeight:600, textDecoration:'none' }}>{team.phone}</a></p>
        </form>
      )}
    </div>
  )
}

// ─── Numbers ─────────────────────────────────────────────────────────────────
export function StatsStrip() {
  return (
    <section className="ld-sec" style={{ background:WHITE, paddingTop:72, paddingBottom:72 }}>
      <div className="ld-wrap ld-stats">
        {STATS.map((s, i) => (
          <div key={i} className="ld-stat">
            <div style={{ fontFamily:SERIF, fontSize:'clamp(40px,4.6vw,60px)', fontWeight:600, color:NAVY, lineHeight:1, letterSpacing:'-0.02em' }}>
              <Counter to={s.num} suffix={s.suffix}/>
            </div>
            <div style={{ fontSize:14.5, color:INK, marginTop:10 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Before / after: drag to compare a real job ──────────────────────────────
export function BeforeAfter() {
  const [ref, shown] = useReveal(0.3)
  const [pos, setPos] = useState(50)
  const box = useRef(null)
  const dragging = useRef(false)
  const touched = useRef(false)
  const place = clientX => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100)))
  }
  // A short sweep the first time it scrolls into view, so it reads as draggable.
  useEffect(() => {
    if (!shown || touched.current) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    let raf
    const tick = now => {
      if (touched.current) return
      const t = Math.min((now - start) / 1600, 1)
      setPos(50 + Math.sin(t * Math.PI * 2) * 16 * (1 - t * 0.35))
      if (t < 1) raf = requestAnimationFrame(tick); else setPos(50)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [shown])

  return (
    <section ref={ref} className={`ld-sec reveal ${shown ? 'is-in' : ''}`} style={{ background:OFF }}>
      <div className="ld-wrap ld-ba-grid">
        <div>
          <Heading label="Before and after" lede="We photographed this roof from our drone on June 22: an aging roof with worn valleys. Two days later it had a new one. Drag the handle to see the difference.">
            Same house. <em>Two days apart.</em>
          </Heading>
          <p style={{ fontSize:14, color:MUTED, marginTop:22 }}>Both photos are ours. Nothing here is stock.</p>
        </div>
        <div ref={box} className="ld-ba"
          onPointerDown={e => { touched.current = true; dragging.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); place(e.clientX) }}
          onPointerMove={e => { if (dragging.current) place(e.clientX) }}
          onPointerUp={() => { dragging.current = false }} onPointerCancel={() => { dragging.current = false }}>
          <img src="/photos/compare-after.jpg" alt="The same home after LD Roofing replaced the roof" loading="lazy"/>
          <img src="/photos/compare-before.jpg" alt="An aging roof with worn valleys before replacement" loading="lazy" style={{ clipPath:`inset(0 ${100 - pos}% 0 0)` }}/>
          <span className="ld-ba-tag" style={{ left:16 }}>Before</span>
          <span className="ld-ba-tag" style={{ right:16 }}>After</span>
          <div className="ld-ba-handle" style={{ left:`${pos}%` }}>
            <button type="button" className="ld-ba-knob" role="slider" aria-label="Compare before and after" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
              onKeyDown={e => {
                if (e.key === 'ArrowLeft') { touched.current = true; setPos(p => Math.max(2, p - 4)) }
                if (e.key === 'ArrowRight') { touched.current = true; setPos(p => Math.min(98, p + 4)) }
              }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 5l-4 5 4 5M13 5l4 5-4 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Services: a list that previews as you move through it ───────────────────
const SERVICE_PICKS = [
  ['roof-replacement', '/photos/work-courtyard.jpg'],
  ['roof-repair', '/photos/work-ridge-detail.jpg'],
  ['roof-leak-repair', '/photos/compare-before.jpg'],
  ['storm-damage-repair', '/photos/work-hip-ranch.jpg'],
  ['insurance-claims', '/photos/work-dormers.jpg'],
  ['roof-inspection', '/photos/work-estate-roof.jpg'],
  ['commercial-roofing', '/photos/gallery-commercial-flat-dfw.jpg'],
]
export function ServicesSection() {
  const [ref, shown] = useReveal(0.08)
  const [active, setActive] = useState(0)
  const list = SERVICE_PICKS.map(([slug, img]) => ({ ...SERVICES.find(s => s.slug === slug), img })).filter(s => s.slug)
  const cur = list[active]
  return (
    <section id="services" ref={ref} className={`ld-sec reveal ${shown ? 'is-in' : ''}`} style={{ background:WHITE }}>
      <div className="ld-wrap ld-svc-grid">
        <div>
          <Heading label="What we do" lede="From a single leak to a full replacement, on homes and commercial buildings.">
            One crew for <em>the whole roof.</em>
          </Heading>
          <div className="ld-svc-list has-active" style={{ marginTop:36, borderTop:`1px solid ${NAVY}` }}>
            {list.map((s, i) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className={`ld-svc-row ${i === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <div><h3>{s.title}</h3><p>{s.short}</p></div>
                <Arrow size={22}/>
              </Link>
            ))}
          </div>
          <Link to="/services" className="ld-pill ld-pill--line" style={{ marginTop:28 }}>All roofing services <Arrow/></Link>
        </div>
        <div className="ld-svc-preview" aria-hidden="true">
          <div style={{ position:'relative', borderRadius:24, overflow:'hidden', aspectRatio:'4/5', background:OFF }}>
            {list.map((s, i) => (
              <img key={s.slug} src={s.img} alt="" loading="lazy"
                style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity: i === active ? 1 : 0, transform: i === active ? 'scale(1)' : 'scale(1.04)', transition:'opacity .5s ease, transform .9s ease' }}/>
            ))}
          </div>
          <div key={cur.slug} className="ld-quote" style={{ marginTop:20 }}>
            <div style={{ fontFamily:SERIF, fontSize:22, color:NAVY, marginBottom:6 }}>{cur.title}</div>
            <p style={{ fontSize:15.5, color:INK, lineHeight:1.7 }}>{cur.short}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── A video clip in a frame small enough to stay sharp ──────────────────────
function Clip({ src, poster, label }) {
  const v = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [prog, setProg] = useState(0)
  useEffect(() => {
    const el = v.current
    if (!el) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {}); else el.pause()
    }, { threshold:0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const toggle = () => { const el = v.current; if (!el) return; if (el.paused) el.play().catch(() => {}); else el.pause() }
  const seek = e => {
    const el = v.current
    if (!el || !el.duration) return
    const r = e.currentTarget.getBoundingClientRect()
    el.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * el.duration
  }
  return (
    <div className="ld-clip">
      <video ref={v} muted loop playsInline preload="none" poster={poster} aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={e => setProg(e.currentTarget.duration ? (e.currentTarget.currentTime / e.currentTarget.duration) * 100 : 0)}
        onClick={toggle} style={{ cursor:'pointer' }}>
        <source src={src} type="video/mp4"/>
      </video>
      <div className="ld-clip-bar">
        <button type="button" className="ld-clip-btn" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
          {playing
            ? <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor"/><rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor"/></svg>
            : <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5-9-5.5Z" fill="currentColor"/></svg>}
        </button>
        <div className="ld-clip-track" onClick={seek} role="presentation"><i><b style={{ width:`${prog}%` }}/></i></div>
      </div>
    </div>
  )
}

export function FilmSection() {
  const [ref, shown] = useReveal(0.15)
  const { openSchedule } = useModals()
  return (
    <div ref={ref} className={`reveal ${shown ? 'is-in' : ''}`} style={{ background:WHITE, paddingBottom:24 }}>
      <section className="ld-film">
        <div className="ld-film-grid">
          <div>
            <Heading light label="From above" lede="This is real drone footage of a roof we finished. Your inspection comes with photos, so you see exactly what we see without climbing a ladder.">
              See your roof <em>the way we do.</em>
            </Heading>
            <button type="button" className="ld-pill ld-pill--orange" style={{ marginTop:30 }} onClick={openSchedule}>Book a free inspection <Arrow/></button>
          </div>
          <Clip src={WORK_VIDEO} poster={WORK_POSTER} label="Drone footage of a finished LD Roofing replacement"/>
        </div>
      </section>
    </div>
  )
}

// ─── Roof types: a rail you can drag ─────────────────────────────────────────
export function RoofTypesSection() {
  const [ref, shown] = useReveal(0.08)
  const rail = useRef(null)
  const drag = useRef({ on:false, x:0, left:0, moved:false })
  const nudge = dir => rail.current?.scrollBy({ left: dir * Math.min(640, rail.current.clientWidth * 0.8), behavior:'smooth' })
  const down = e => {
    if (e.pointerType !== 'mouse') return
    drag.current = { on:true, x:e.clientX, left:rail.current.scrollLeft, moved:false }
  }
  const move = e => {
    const d = drag.current
    if (!d.on) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 6) { d.moved = true; rail.current.classList.add('is-drag') }
    rail.current.scrollLeft = d.left - dx
  }
  const up = () => { drag.current.on = false; rail.current?.classList.remove('is-drag') }
  return (
    <section id="roof-types" ref={ref} className={`ld-sec reveal ${shown ? 'is-in' : ''}`} style={{ background:WHITE, overflow:'hidden' }}>
      <div className="ld-wrap">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap:24, flexWrap:'wrap', marginBottom:36 }}>
          <Heading label="Roof types" lede="Shingle, metal, tile, and flat systems. Drag through them, then open one to see how long it lasts and where it works best.">
            The right roof <em>for your house.</em>
          </Heading>
          <div style={{ display:'flex', gap:10 }}>
            <button type="button" className="ld-round" aria-label="Previous roof types" onClick={() => nudge(-1)}><Arrow dir="left"/></button>
            <button type="button" className="ld-round" aria-label="More roof types" onClick={() => nudge(1)}><Arrow/></button>
          </div>
        </div>
        <div ref={rail} className="ld-rail" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}
          onClickCapture={e => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false } }}>
          {ROOF_TYPES.map(rt => (
            <Link key={rt.slug} to={`/roof-types/${rt.slug}`} className="ld-rt" draggable={false}>
              <img src={rt.img} alt={`${rt.name} roofing`} loading="lazy" draggable={false}/>
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(10,12,16,0.82) 0%, rgba(10,12,16,0.1) 52%, rgba(10,12,16,0) 100%)' }}/>
              <span style={{ position:'absolute', top:16, left:16, fontSize:12.5, fontWeight:600, color:NAVY, background:'rgba(255,255,255,0.92)', padding:'6px 12px', borderRadius:999 }}>{rt.life}</span>
              <div style={{ position:'absolute', left:20, right:20, bottom:20 }}>
                <div style={{ fontFamily:SERIF, fontSize:25, color:WHITE, lineHeight:1.15, marginBottom:6 }}>{rt.name}</div>
                <div style={{ fontSize:13.5, color:'rgba(255,255,255,0.8)', marginBottom:10 }}>{rt.tag}</div>
                <span className="ld-rt-more">See details <Arrow size={14}/></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── The two families ────────────────────────────────────────────────────────
export function Divisions() {
  const [ref, shown] = useReveal(0.1)
  const { metro } = useMetro()
  const order = metro === 'dallas' ? [TEAMS.dallas, TEAMS.houston] : [TEAMS.houston, TEAMS.dallas]
  return (
    <section ref={ref} className={`ld-sec reveal ${shown ? 'is-in' : ''}`} style={{ background:OFF }}>
      <div className="ld-wrap">
        <Heading label="Who shows up" lede="You deal with an owner, not a call center. These are the people who answer the phone and stand behind the work." style={{ marginBottom:44 }}>
          Two families. <em>One standard.</em>
        </Heading>
        <div className="ld-fam">
          {order.map(t => (
            <div key={t.key} className={`ld-fam-card ${t.key === metro ? 'is-near' : ''}`}>
              <img src={t.img} alt={`${t.names}, ${t.label} division`} loading="lazy"/>
              <div>
                <div style={{ fontSize:13.5, fontWeight:600, color:ORANGE, marginBottom:6 }}>{t.label} division</div>
                <div style={{ fontFamily:SERIF, fontSize:25, color:NAVY, lineHeight:1.15, marginBottom:10 }}>{t.names}</div>
                <p style={{ fontSize:14.5, color:INK, lineHeight:1.7, marginBottom:18 }}>{t.desc}</p>
                <a href={`tel:${t.phone}`} className={`ld-pill ${t.key === metro ? 'ld-pill--navy' : 'ld-pill--line'}`} style={{ padding:'12px 20px', fontSize:14.5 }}><PhoneIcon/> Call {t.first} {t.phone}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Recent work: photos you can open, plus a second drone clip ──────────────
export function Gallery() {
  const [ref, shown] = useReveal(0.06)
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(d => setOpen(i => (i + d + GALLERY.length) % GALLERY.length), [])
  useEffect(() => {
    if (open === null) return
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    document.addEventListener('keydown', key)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev }
  }, [open, close, step])
  return (
    <section ref={ref} className={`ld-sec reveal ${shown ? 'is-in' : ''}`} style={{ background:WHITE }}>
      <div className="ld-wrap">
        <Heading label="Recent work" lede="Homes and commercial buildings across Houston and Dallas-Fort Worth. Click any photo to see it full size." style={{ marginBottom:40 }}>
          Roofs we’ve <em>put our name on.</em>
        </Heading>
        <div className="ld-gal">
          <div className="ld-gal-wide" style={{ gridColumn:'span 2', gridRow:'span 2', borderRadius:18, overflow:'hidden' }}>
            <div style={{ height:'100%' }} className="ld-gal-clip">
              <Clip src="/videos/roof-flyover.mp4" poster="/photos/roof-flyover-poster.jpg" label="Drone flyover of a home we re-roofed"/>
            </div>
          </div>
          {GALLERY.map((g, i) => (
            <button key={g.src} type="button" className={`ld-gal-cell ${g.wide ? 'ld-gal-wide' : ''}`} style={g.wide ? { gridColumn:'span 2' } : undefined}
              onClick={() => setOpen(i)} aria-label={`Open photo: ${g.label}`}>
              <img src={g.src} alt={g.label} loading="lazy"/>
              <span className="ld-gal-cap">{g.label}</span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="ld-lightbox" role="dialog" aria-modal="true" aria-label={GALLERY[open].label} onClick={close}>
          <button type="button" className="ld-round" aria-label="Previous photo" style={{ position:'absolute', left:20, top:'50%', marginTop:-24 }} onClick={e => { e.stopPropagation(); step(-1) }}><Arrow dir="left"/></button>
          <figure style={{ margin:0, textAlign:'center' }} onClick={e => e.stopPropagation()}>
            <img src={GALLERY[open].src} alt={GALLERY[open].label}/>
            <figcaption style={{ color:'rgba(255,255,255,0.85)', fontSize:14.5, marginTop:14 }}>{GALLERY[open].label} <span style={{ opacity:0.5 }}>· {open + 1} of {GALLERY.length}</span></figcaption>
          </figure>
          <button type="button" className="ld-round" aria-label="Next photo" style={{ position:'absolute', right:20, top:'50%', marginTop:-24 }} onClick={e => { e.stopPropagation(); step(1) }}><Arrow/></button>
          <button type="button" className="ld-round" aria-label="Close photo" style={{ position:'absolute', right:20, top:20 }} onClick={close}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
          </button>
        </div>
      )}
      <style>{`.ld-gal-clip .ld-clip{height:100%;aspect-ratio:auto;border-radius:0}`}</style>
    </section>
  )
}

// ─── Process: four panels, the open one tells you what happens ───────────────
export function ProcessSection() {
  const { openSchedule } = useModals()
  const [ref, shown] = useReveal(0.1)
  const [on, setOn] = useState(0)
  return (
    <section id="process" ref={ref} className={`ld-sec reveal ${shown ? 'is-in' : ''}`} style={{ background:WHITE }}>
      <div className="ld-wrap">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap:24, flexWrap:'wrap', marginBottom:40 }}>
          <Heading label="How it works" lede="Four steps, no surprises. Tap a step to see what actually happens.">
            From first call <em>to final walkthrough.</em>
          </Heading>
          <button type="button" className="ld-pill ld-pill--navy" onClick={openSchedule}>Start with a free inspection <Arrow/></button>
        </div>
        <div className="ld-steps">
          {PROCESS.map((p, i) => (
            <button key={p.n} type="button" className={`ld-step ${i === on ? 'is-on' : ''}`} aria-expanded={i === on}
              onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <span style={{ fontFamily:SERIF, fontSize:48, lineHeight:1, color: i === on ? ORANGE : '#C9C5BC', transition:'color .35s ease' }}>{i + 1}</span>
              <span style={{ display:'block' }}>
                <span style={{ display:'block', fontFamily:SERIF, fontSize:21, lineHeight:1.2, marginBottom:10 }}>{p.title}</span>
                <span className="ld-step-desc" style={{ display:'block' }}>{p.desc}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Reviews: one at a time, in the customer's words ─────────────────────────
export function ReviewsSection() {
  const [ref, shown] = useReveal(0.1)
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const n = REVIEWS.length
  useEffect(() => {
    if (hold || !shown) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI(x => (x + 1) % n), 8000)
    return () => clearInterval(t)
  }, [hold, shown, n])
  const r = REVIEWS[i]
  return (
    <section id="reviews" ref={ref} className={`ld-sec reveal ${shown ? 'is-in' : ''}`} style={{ background:OFF }}>
      <div className="ld-wrap ld-rev-grid">
        <div>
          <div className="ld-label">Reviews</div>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <GoogleG size={34}/>
            <div style={{ fontFamily:SERIF, fontSize:72, fontWeight:600, color:NAVY, lineHeight:0.9, letterSpacing:'-0.03em' }}>{RATING.value}</div>
          </div>
          <div style={{ marginTop:14 }}><Stars/></div>
          <p style={{ fontSize:15.5, color:INK, lineHeight:1.65, marginTop:12 }}>Across {RATING.count} Google reviews from homeowners and business owners in Houston and Dallas.</p>
          <a href="https://www.google.com/search?q=LD+Roofing+%26+Exteriors+reviews" target="_blank" rel="noreferrer" className="ld-pill ld-pill--line" style={{ marginTop:22 }}>Read them on Google <Arrow/></a>
        </div>
        <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <figure key={i} className="ld-quote" style={{ margin:0, minHeight:250 }}>
            <blockquote style={{ fontFamily:SERIF, fontSize:'clamp(24px,3vw,38px)', lineHeight:1.3, letterSpacing:'-0.01em', color:NAVY, margin:0 }}>{r.text}</blockquote>
            <figcaption style={{ marginTop:24, fontSize:15.5, color:INK }}><strong style={{ color:NAVY }}>{r.name}</strong> · {r.role}</figcaption>
          </figure>
          <div style={{ display:'flex', alignItems:'center', gap:14, marginTop:30 }}>
            <button type="button" className="ld-round" aria-label="Previous review" onClick={() => setI((i - 1 + n) % n)}><Arrow dir="left"/></button>
            <button type="button" className="ld-round" aria-label="Next review" onClick={() => setI((i + 1) % n)}><Arrow/></button>
            <span style={{ fontSize:14, color:MUTED }} aria-live="polite">{i + 1} of {n}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Service areas: type your city ───────────────────────────────────────────
export function ServiceAreasSection() {
  const [ref, shown] = useReveal(0.1)
  const { metro, team } = useMetro()
  const [q, setQ] = useState('')
  const term = q.trim().toLowerCase()
  const matches = term ? LOCATIONS.filter(l => l.name.toLowerCase().includes(term)).slice(0, 8) : []
  const cities = citiesByMetro(metro || 'houston')
  return (
    <section id="service-areas" ref={ref} className={`ld-sec reveal ${shown ? 'is-in' : ''}`} style={{ background:WHITE }}>
      <div className="ld-wrap ld-area-grid">
        <div>
          <Heading label="Service areas" lede="We cover greater Houston and Dallas-Fort Worth, plus the cities around them. Type yours to check.">
            Do we come <em>to you?</em>
          </Heading>
          <div style={{ position:'relative', marginTop:28, maxWidth:440 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ position:'absolute', left:18, top:17, color:MUTED }}><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8"/><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
            <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Your city or county" aria-label="Search the cities and counties we serve"
              style={{ width:'100%', padding:'15px 18px 15px 46px', font:"400 16px 'Barlow',sans-serif", border:`1px solid ${BORDER}`, borderRadius:999, outline:'none', background:OFF, color:'#0D0D0D' }}/>
          </div>
          <div aria-live="polite" style={{ marginTop:16, minHeight:54, maxWidth:440 }}>
            {term && matches.length > 0 && matches.map(l => (
              <Link key={l.slug} to={`/service-areas/${l.slug}`} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, padding:'13px 4px', borderBottom:`1px solid ${BORDER}`, textDecoration:'none', color:NAVY, fontSize:16, fontWeight:600 }}>
                <span>Yes, we serve {placeName(l)}</span><span style={{ color:ORANGE, display:'inline-flex' }}><Arrow/></span>
              </Link>
            ))}
            {term && matches.length === 0 && (
              <p style={{ fontSize:15.5, color:INK, lineHeight:1.65 }}>We don’t have a page for that one yet, but we may still cover it. Call {team.first} at <a href={`tel:${team.phone}`} style={{ color:NAVY, fontWeight:600, textDecoration:'none' }}>{team.phone}</a> and ask.</p>
            )}
          </div>
        </div>
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, flexWrap:'wrap', marginBottom:20 }}>
            <div style={{ fontFamily:SERIF, fontSize:22, color:NAVY }}>{team.area}</div>
            <MetroSwitch light/>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {cities.map(c => (<Link key={c.slug} to={`/service-areas/${c.slug}`} className="ld-chip">{c.name}</Link>))}
          </div>
          <Link to="/service-areas" style={{ display:'inline-flex', alignItems:'center', gap:8, marginTop:24, fontSize:15, fontWeight:600, color:NAVY, textDecoration:'none' }}>All cities and counties <Arrow/></Link>
        </div>
      </div>
    </section>
  )
}

// ─── Closing panel ───────────────────────────────────────────────────────────
export function CTA() {
  const { openSchedule } = useModals()
  const { team } = useMetro()
  return (
    <div style={{ background:WHITE }}>
      <section className="ld-close">
        <img src="/photos/hero-roof-3.jpg" alt="" loading="lazy" style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover' }}/>
        <div style={{ position:'absolute', inset:0, background:'rgba(10,12,16,0.58)' }}/>
        <div style={{ position:'relative', maxWidth:720, margin:'0 auto' }}>
          <h2 style={{ fontFamily:SERIF, fontWeight:600, fontSize:'clamp(34px,4.8vw,60px)', color:WHITE, lineHeight:1.05, letterSpacing:'-0.02em', marginBottom:18 }}>Your roof deserves <em style={{ fontWeight:400 }}>a second opinion.</em></h2>
          <p style={{ fontSize:17.5, color:'rgba(255,255,255,0.88)', lineHeight:1.7, marginBottom:34 }}>The inspection is free. You get a straight answer with photos, and no pressure either way.</p>
          <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
            <button type="button" className="ld-pill ld-pill--orange" onClick={openSchedule}>Book a free inspection <Arrow/></button>
            <a className="ld-pill ld-pill--glass" href={`tel:${team.phone}`}><PhoneIcon/> Call {team.first} {team.phone}</a>
          </div>
        </div>
      </section>
    </div>
  )
}
