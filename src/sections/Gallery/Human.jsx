import { useEffect, useState } from 'react'
import { Link } from '../../router'
import { site } from '../../data/site'
import { liveProjects } from '../../data/projects'
import Scribble from '../../components/Scribble/Scribble'
import { useVisitorName } from '../../lib/visitor'
import { returning } from '../../lib/visit'
import { cx } from '../../utils'
import office from '../../assets/venkatesh.jpg'
import './Human.css'

/*
  About, the human side: his photo taped to the page with notes around it about what he does, where
  he is and the time there right now, a few plain facts, and the road so far.
*/
const CITY = 'Hyderabad'
const COUNTRY = 'India'
const ZONE = 'Asia/Kolkata' // Indian Standard Time
const SINCE = 2022
const BUILT = '18+' // projects & enterprise workflows built since 2022
const CLIENTS = ['Java & Spring Boot', 'AI / ML', 'ServiceNow CAD/CSA', 'React']

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  return now
}

/*
  The availability line on the first screen: available, where, and the time there. Returning
  visitors get a welcome back first, by name if they gave one on the welcome page.
*/
export function Here({ className }) {
  const now = useClock()
  const name = useVisitorName()
  const [hello, setHello] = useState(returning)
  useEffect(() => {
    if (!hello) return
    const id = setTimeout(() => setHello(false), 4500)
    return () => clearTimeout(id)
  }, [hello])
  const time = now.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: ZONE }).replace(' ', '\u202f')
  return (
    <span className={cx(className, 'is-on')}>
      {hello ? `Welcome back${name ? `, ${name}` : ''}` : `Available for new work · ${CITY}, ${time}`}
    </span>
  )
}

/* His photo taped to the page, with what he does written around it. */
export function Sticker() {
  return (
    <figure className="hu__print is-main">
      <span className="hu__tape" aria-hidden="true" />
      <img src={office} alt="Venkatesh Erla — Software Engineer" width="900" height="1125" loading="lazy" decoding="async" />
      <figcaption className="hu__cap">engineering with purpose</figcaption>
      <Scribble to="right" className="hu__n is-1">
        builds Spring Boot APIs
      </Scribble>
      <Scribble to="left" className="hu__n is-2">
        trains PyTorch &amp; AI models
      </Scribble>
      <Scribble to="right" className="hu__n is-3">
        automates ServiceNow flows
      </Scribble>
      <Scribble to="left" className="hu__n is-4">
        ships React frontends
      </Scribble>
    </figure>
  )
}

/* Where he is and what he's working on, right now. */
export function LifeCards() {
  const now = useClock()
  const time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: ZONE })
  const day = now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', timeZone: ZONE })
  const hour = Number(now.toLocaleString('en-GB', { hour: 'numeric', hour12: false, timeZone: ZONE }))
  const mood = hour < 6 ? 'probably asleep' : hour < 9 ? 'first coffee' : hour < 18 ? 'at the desk' : hour < 23 ? 'still building' : 'one more bug'
  return (
    <div className="hu__life">
      <div className="hu__card is-clock">
        <p className="hu__k">
          {CITY}, IN <span>· {mood}</span>
        </p>
        <p className="hu__time">{time}</p>
        <p className="hu__sub">{day}</p>
      </div>
      {site.now && (
        <div className="hu__card is-now">
          <p className="hu__k">
            {site.now.label}
          </p>
          <p className="hu__now">{site.now.text}</p>
          <p className="hu__sub">{site.now.focus}</p>
        </div>
      )}
    </div>
  )
}

/* A few plain facts. */
export function Facts() {
  const facts = [
    ['Based in', `${CITY}, ${COUNTRY}`],
    ['Building since', `${SINCE}, B.Tech CSE (AI & ML)`],
    ['Out there now', `${liveProjects.length} featured repos on GitHub`],
    ['Works in', 'Java · Spring Boot · Python · React · ServiceNow'],
    ['Certifications', 'ServiceNow CAD (27262933) · CSA (27498439)'],
  ]
  return (
    <dl className="hu__facts">
      {facts.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/*
  The road so far: years of client work, a team build, the five on this page, and a stop that isn't
  built yet. The five are a selection, not the limit, and the road shows that.
*/
export function Road() {
  const thisYear = new Date().getFullYear()
  const stops = [
    { year: SINCE, title: 'Started B.Tech CSE (AI & ML)', text: 'PBR Visvodaya Institute of Technology & Science (8.69 CGPA).', start: true },
    { year: '2025', title: 'ServiceNow Intern @ BrainOvision', text: 'Earned ServiceNow CSA & CAD dual certifications.' },
    { year: '2025–26', title: 'ML & Backend Intern @ Deeksha', text: 'Shipped Spring Boot APIs, Ethereum smart contracts & ML endpoints.' },
    { year: thisYear, title: `Five picked from ${BUILT}`, text: '7+ hackathon wins, 100+ LeetCode solved, open-source on GitHub.', five: true },
    { year: 'Next', title: 'Your engineering team', text: 'SDE, Java Backend, AI/ML, or ServiceNow roles.', next: true },
  ]
  return (
    <section className="hu__road" aria-labelledby="hu-road">
      <header className="hu__road-head">
        <p className="g-meta label">
          <span className="g-square" aria-hidden="true" />
          The road so far
        </p>
        <h3 id="hu-road" className="hu__road-title">
          {SINCE} <em>to now</em>
        </h3>
        <p className="hu__road-sub">{BUILT} websites in, and still getting better at it.</p>
      </header>
      <ol className="hu__stops">
        {stops.map((s, i) => (
          <li key={i} className={cx(s.start && 'is-start', s.five && 'is-now', s.next && 'is-next')}>
            <p className="hu__year">{s.year}</p>
            <i className="hu__dot" aria-hidden="true" />
            <div className="hu__stop">
              <b>{s.title}</b>
              <span>{s.text}</span>
              {s.five && (
                <span className="hu__five">
                  {liveProjects.map((p) => (
                    <Link key={p.id} to={`/work/${p.id}`}>
                      {p.title}
                    </Link>
                  ))}
                </span>
              )}
              {s.next && (
                <Link to="/work#contact" className="hu__next">
                  Bring me the brief <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
      <Scribble to="left" className="hu__road-note">
        where I am now, not where I stop.
      </Scribble>
    </section>
  )
}