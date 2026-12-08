import { useEffect, useRef, useState } from 'react'
import * as D from './data.js'
const { img } = D
const link = (p) =>  p

// Fades a block in the first time it scrolls into view.
function Reveal({ children, className = '' }) {
  const ref = useRef(); const [on, setOn] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), o.disconnect()), { threshold: 0.12 })
    o.observe(ref.current); return () => o.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${on ? 'in' : ''} ${className}`}>{children}</div>
}

function Header() {
  const [open, setOpen] = useState(false)
  return (<header className="header">
    <a href="#top"><img className="logo" src={img('/zb-logo/Logo%20Mark.svg')} alt="ZingBizz logo" /></a>
    <nav className="nav">{D.nav.slice(0, 6).map(([t, p]) => <a key={t} href={link(p)}>{t}</a>)}</nav>
    <a className="btn" href={link('/contact')}>Let's Talk</a>
    <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
    {open && <div className="menu" onClick={() => setOpen(false)}>{D.nav.map(([t, p]) => <a key={t} href={link(p)}>{t}</a>)}</div>}
  </header>)
}

function Hero() {
  return (<section className="hero" id="top">
    <img className="wordmark" src={img('/hero/zingbizz-wordmark.webp')} alt="ZingBizz" />
    <h1>Digital marketing and branding agency in Chennai</h1>
    <p>Branding, websites, apps and AI-driven campaigns, built by one team.</p>
    <small>Digital studio in Chennai <a href="https://www.linkedin.com/company/zingbizz/">LinkedIn</a> / <a href="https://www.instagram.com/zingbizz/">Instagram</a></small>
  </section>)
}

function Reels() {
  const [playing, setPlaying] = useState(true)
  const box = useRef()
  useEffect(() => { box.current.querySelectorAll('video').forEach(v => playing ? v.play().catch(() => {}) : v.pause()) }, [playing])
  return (<section className="sec"><Reveal>
    <h2>We make ads people don't skip. Weird, right?</h2>
    <button className="btn ghost" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'} Reel</button>
    <p className="lead">Campaign films, brand launches and social cutdowns, written, shot and edited in-house. The kind of work people finish watching.</p>
    <h3>Reels &amp; short-form video that get watched</h3>
    <p className="lead">Vertical ads and social cutdowns shot, edited and sound-designed by our in-house team in Chennai.</p>
    {/* Only 6Tile-5.webm was visible on the page; the other file names follow its pattern and are assumed. */}
    <div className="reels" ref={box}>{[1, 2, 3, 4, 5, 6].map(n => <video key={n} src={img(`/home/6tiles/6Tile-${n}.webm`)} muted loop playsInline autoPlay />)}</div>
    <a className="more" href={link('/services/content-production')}>Our approach →</a>
  </Reveal></section>)
}

function Pillars() {
  return (<section className="sec"><Reveal>
    <h2>Our Core Services</h2><p className="lead">9 disciplines, three jobs, one team. All of it in-house.</p>
    <div className="grid3">{D.pillars.map(p => (<article className="pillar" key={p.t}>
      <img src={img(p.img)} alt="" loading="lazy" />
      <div className="pbody"><span>{p.n}</span><h3>{p.t}</h3><p>{p.d}</p>
        <ul>{p.links.map(([t, h]) => <li key={t}>{h ? <a href={link(h)}>{t}</a> : t}</li>)}</ul></div>
    </article>))}</div>
  </Reveal></section>)
}

function Channels() {
  const [i, setI] = useState(0); const c = D.channels[i]
  return (<section className="sec"><Reveal>
    <p className="eyebrow">Digital marketing</p><h2>One lead. Four channels. One team.</h2>
    <p className="lead">From the ad they scroll past to the call they book, every step is run in-house.</p>
    <div className="split">
      <ol className="tabs">{D.channels.map((x, k) => <li key={x.t}><button className={k === i ? 'on' : ''} onClick={() => setI(k)}>0{k + 1} {x.t}</button></li>)}</ol>
      <div className="panel" key={i}>
        <h3>{c.h}</h3><p>{c.d}</p>{c.stat && <p className="stat">{c.stat}</p>}
        <a className="btn" href={link(c.href)}>{c.cta} →</a>
        {i === 0 && <div className="phone"><b>yourbrand</b><i>Sponsored</i>
          <video src={img('/home/6tiles/6Tile-5.webm')} muted loop playsInline autoPlay /><span>Learn more ›</span></div>}
      </div>
    </div>
  </Reveal></section>)
}

function YouTube() {
  const [k, setK] = useState(0)
  return (<section className="sec"><Reveal>
    <p className="eyebrow">YouTube as a Service</p>
    <h2>YouTube as a Service: we run your channel, start to finish.</h2>
    <p className="lead">Strategy, scripts, shoots, edits, thumbnails, publishing and reporting, done for you every month by the crew behind our ads and brand films.</p>
    <div className="split">
      <div className="player"><img src={img('/zb-logo/ZB-logomark-white.svg')} alt="" /><p>Episode 0{k + 1} · {D.chapters[k][1]}</p>
        <div className="bar"><span style={{ width: `${((k + 1) / 7) * 100}%` }} /></div><small>{D.chapters[k][0]} / 7:00</small></div>
      <ol className="chapters"><li className="muted">Chapters {k + 1} / 7</li>{D.chapters.map(([t, n, d], j) => (
        <li key={n}><button className={j === k ? 'on' : ''} onClick={() => setK(j)}>{t} {n}</button>{j === k && d && <p>{d}</p>}</li>))}</ol>
    </div>
    <a className="btn" href={link('/services/content-production')}>Start your channel</a>
  </Reveal></section>)
}

function Stats() {
  return (<section className="sec stats"><Reveal>
    <div className="nums"><div><b>8Y+</b></div>
      <div><img src={img('/home/doc.svg')} alt="" /><b>800+</b>Projects Completed</div>
      <div><img src={img('/home/happy.svg')} alt="" /><b>250+</b>Happy Clients</div></div>
    <h2>We are here to change the game</h2><p className="lead">Reach us to discover how we can help you</p>
    <a className="btn" href={link('/contact')}>Let's Talk ↗</a>
  </Reveal></section>)
}

function Logos() {
  const row = [...D.clients, ...D.clients]
  return (<div className="marquee" aria-label="Client logos"><div className="track">
    {row.map((c, n) => <img key={n} src={img(`/clients-logo/${c}.avif`)} alt={c} loading="lazy" />)}</div></div>)
}

function Testimonials() {
  const [i, setI] = useState(0); const n = D.reviews.length; const [t, name, role] = D.reviews[i]
  return (<section className="sec"><Reveal>
    <p className="eyebrow">Testimonials</p><h2>What our happy clients say about us</h2>
    <a className="lead" href="https://maps.app.goo.gl/2VLzSucJi1caZscG7">★★★★★ 5 on Google · Trusted by many businesses</a>
    <blockquote key={i} className="quote"><p>{t}</p>
      <footer><img src={img('/home/avatar.svg')} alt="" /><div><b>{name}</b><br />{role}</div></footer></blockquote>
    <div className="arrows"><button aria-label="Previous" onClick={() => setI((i + n - 1) % n)}>←</button><span>{i + 1}/{n}</span><button aria-label="Next" onClick={() => setI((i + 1) % n)}>→</button></div>
  </Reveal></section>)
}

function Fit() {
  return (<section className="sec"><Reveal><div className="grid2">
    <div className="card"><h3>Great Fit</h3><ul className="ticks">{D.fit.map(x => <li key={x}>{x}</li>)}</ul></div>
    <div className="card dim"><h3>Probably Not</h3><ul className="crosses">{D.notFit.map(x => <li key={x}>{x}</li>)}</ul></div>
  </div></Reveal></section>)
}

function Calculator() {
  const [d, setD] = useState('?????')
  const shuffle = () => setD(Array.from({ length: 5 }, () => Math.floor(Math.random() * 10)).join(''))
  return (<section className="sec"><Reveal><div className="split">
    <div><p className="eyebrow">Cost calculator</p><h2>What would yours cost?</h2>
      <p className="lead">Answer a few questions about what you need. A detailed, line-by-line quote for your website lands in your inbox in under a minute. No sales call first, no obligation after.</p>
      <p>Free · Under 60 seconds · Quote by email</p><a className="btn" href={link('/calculator')}>Try the calculator</a></div>
    <button className="dice" onClick={shuffle}><b>{d}</b><span>Your number, unknown.</span><small>Tap to shuffle (random digits, not a quote)</small></button>
  </div></Reveal></section>)
}

function Articles() {
  return (<section className="sec"><Reveal><div className="grid4">
    {D.articles.map(([t, d, s]) => <a className="card art" key={s} href={link('/blog/' + s)}><small>Resource · {d}</small><h4>{t}</h4></a>)}
  </div><a className="more" href={link('/blog')}>See All Articles →</a></Reveal></section>)
}

function Cta() {
  return (<section className="cta" style={{ backgroundImage: `linear-gradient(#001929cc,#001929cc),url(${img('/home/office-celebration.webp')})` }}>
    <h2>Let's build something together</h2><a className="btn" href={link('/contact')}>Start a project</a></section>)
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (<section className="sec"><Reveal>
    <p className="eyebrow">FAQ</p><h2>Questions people ask us</h2>
    <p className="lead">The things that come up on almost every first call, answered upfront: what we build, how we scope it, and what happens after launch.</p>
    <div className="split"><div>{D.faq.map(([q, a], k) => (
      <div className={`qa ${open === k ? 'open' : ''}`} key={q}>
        <button onClick={() => setOpen(open === k ? -1 : k)}><span>{String(k + 1).padStart(2, '0')}</span>{q}<i>{open === k ? '−' : '+'}</i></button>
        <div className="ans"><p>{a}</p></div></div>))}</div>
      <aside className="card"><h4>Still not sure where your project fits?</h4><p>Tell us what you are trying to build. We will tell you what it takes — even if the answer is that you do not need us yet.</p>
        <a className="btn" href={link('/contact')}>Talk to us →</a></aside></div>
  </Reveal></section>)
}

function Footer() {
  return (<footer className="footer">
    <img className="flogo" src={img('/zb-logo/Zingbizz-Logo-L.svg')} alt="ZingBizz logo" />
    <div className="fcols">
      <div><h5>Pages</h5>{D.nav.map(([t, p]) => <a key={t} href={link(p)}>{t}</a>)}
        <a href="https://www.facebook.com/zingbizzofficial">Facebook</a><a href="https://www.instagram.com/zingbizz/">Instagram</a><a href="https://x.com/ZingBizz">X</a><a href="https://www.linkedin.com/company/zingbizz/">LinkedIn</a></div>
      <div><h5>Useful Resources</h5>{D.resources.map(([t, u]) => <a key={t} href={u}>{t}</a>)}</div>
      <div><h5>Subscribe to our Newsletter</h5><p>One email a month: new work, what we learned building it, and the occasional guide. No pitches, unsubscribe in one click.</p>
        <form onSubmit={e => e.preventDefault()}><input type="email" placeholder="Email" required /><button className="btn">→</button></form>
        <p>3rd floor, A-13, 3rd Phase, Thiru Vi Ka Industrial Estate, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032</p>
        <p><a href="tel:+919944679414">+91 9944679414</a> | <a href="mailto:connect@zingbizz.com">connect@zingbizz.com</a> | <a href="https://maps.app.goo.gl/2VLzSucJi1caZscG7">Get directions</a></p></div>
    </div>
    <p className="legal">© 2026 ZingBizz. All rights reserved. · <a href={link('/privacy')}>Privacy Policy</a> | <a href={link('/cookies')}>Cookie Policy</a><br />Unofficial educational replica, not the official ZingBizz website.</p>
  </footer>)
}

export default function App() {
  return (<>
    <Header /><main><Hero /><Reels /><Pillars /><Channels /><YouTube /><Stats /><Logos /><Testimonials /><Fit /><Calculator /><Articles /><Cta /><Faq /></main><Footer />
    <a className="wa" href="https://wa.me/919944679414" aria-label="WhatsApp"><img src={img('/whatsapp.svg')} alt="" /></a>
  </>)
}
