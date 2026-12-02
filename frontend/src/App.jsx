import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Bell, Bookmark, CalendarDays,
  Check, ChevronDown, Clock3, Code2, Cpu, Filter, MapPin, Menu, Search, Sparkles,
  Users, X,
} from 'lucide-react'

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')
const STUDENT_ID = '22222222-2222-2222-2222-222222222222'
const fallbackEvents = [
  { id: '550e8400-e29b-41d4-a716-446655440000', title: 'AI Build Night', category: 'Technology', capacity: 50, status: 'open', date: '2026-12-12', time: '5:30 PM – 9:00 PM', location: 'Innovation Lab · Block C', description: 'A hands-on evening to turn bold ideas into working AI prototypes. Find a team, bring a laptop, and get ready to build something that matters.', host: 'Campus AI Society', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85', tone: 'violet', icon: Cpu },
  { id: '550e8400-e29b-41d4-a716-446655440001', title: 'Robotics Sprint', category: 'Engineering', capacity: 30, status: 'open', date: '2026-12-14', time: '10:00 AM – 4:00 PM', location: 'Engineering Makerspace', description: 'Six focused hours, a box of components, and one fun challenge. Join fellow makers to design, assemble, and test a small autonomous robot.', host: 'Robotics Club', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=85', tone: 'orange', icon: Cpu },
  { id: '550e8400-e29b-41d4-a716-446655440002', title: 'Open Source Jam', category: 'Community', capacity: 100, status: 'open', date: '2026-12-17', time: '2:00 PM – 6:00 PM', location: 'Library Commons · Floor 2', description: 'Your first contribution or your fiftieth, everyone belongs here. Meet project maintainers, pick a good-first-issue, and ship something together.', host: 'Developer Student Club', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85', tone: 'green', icon: Code2 },
]
const categories = ['All events', 'Technology', 'Engineering', 'Community']
const formatDate = date => new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
const getEventMeta = event => fallbackEvents.find(item => item.id === event.id) || {
  category: 'Campus life', date: '2026-12-20', time: '4:00 PM – 6:00 PM', location: 'Student Commons',
  description: 'Join students from across campus for an afternoon of ideas, new connections, and hands-on fun.',
  host: 'CampusConnect', image: fallbackEvents[0].image, tone: 'violet', icon: Sparkles,
}

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.detail || `Request failed (${response.status})`)
  }
  return response.status === 204 ? null : response.json()
}

function App() {
  const [events, setEvents] = useState(fallbackEvents)
  const [registeredIds, setRegisteredIds] = useState([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All events')
  const [page, setPage] = useState('discover')
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')
  const [apiStatus, setApiStatus] = useState('loading')
  const [loading, setLoading] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    Promise.all([request('/api/events'), request('/api/me/registrations', { headers: { 'X-User-Id': STUDENT_ID } })])
      .then(([data, registrations]) => {
        if (Array.isArray(data) && data.length) setEvents(data)
        if (Array.isArray(registrations)) setRegisteredIds(registrations.map(item => item.events?.id).filter(Boolean))
        setApiStatus('online')
      })
      .catch(() => setApiStatus('offline'))
  }, [])

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 4200)
    return () => clearTimeout(timer)
  }, [notice])

  const filteredEvents = useMemo(() => events.filter(event => {
    const meta = getEventMeta(event)
    const matchesSearch = `${event.title} ${meta.category} ${meta.location}`.toLowerCase().includes(query.toLowerCase())
    return matchesSearch && (category === 'All events' || meta.category === category)
  }), [events, query, category])
  const myEvents = events.filter(event => registeredIds.includes(event.id))

  async function register(event) {
    if (registeredIds.includes(event.id)) {
      setNotice('You’re already on the list for this event.')
      return
    }
    setLoading(true)
    try {
      await request('/api/registrations', {
        method: 'POST', headers: { 'X-User-Id': STUDENT_ID }, body: JSON.stringify({ event_id: event.id }),
      })
      setRegisteredIds(ids => [...ids, event.id])
      setApiStatus('online')
      setNotice(`You’re in! See you at ${event.title}.`)
    } catch (error) {
      if (apiStatus === 'offline') {
        setRegisteredIds(ids => [...ids, event.id])
        setNotice('You’re in! (Demo mode — start the backend to save this registration.)')
      } else setNotice(error.message === 'DUPLICATE_REGISTRATION' ? 'You’re already registered for this event.' : error.message)
    } finally {
      setLoading(false)
    }
  }

  const navigate = (nextPage) => { setPage(nextPage); setSelected(null); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return <div className="app-shell">
    <header className="topbar">
      <div className="topbar-inner">
        <button className="brand" onClick={() => navigate('discover')} aria-label="CampusConnect home">
          <span className="brand-mark"><Sparkles size={19} strokeWidth={2.3} /></span>
          <span className="brand-name">campus<span>connect</span><i>.</i></span>
        </button>
        <button className="mobile-menu" onClick={() => setMenuOpen(open => !open)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <button className={`nav-link ${page === 'discover' ? 'active' : ''}`} onClick={() => navigate('discover')}>Discover</button>
          <button className={`nav-link ${page === 'registrations' ? 'active' : ''}`} onClick={() => navigate('registrations')}>My events{registeredIds.length > 0 && <span className="nav-count">{registeredIds.length}</span>}</button>
        </nav>
        <div className="topbar-right"><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><span /></button><div className="profile"><div className="avatar">S</div><div className="profile-text"><b>Sam Taylor</b><span>Student member</span></div><ChevronDown size={15} className="profile-chevron" /></div></div>
      </div>
    </header>

    <main>
      {selected ? <EventDetail event={selected} registered={registeredIds.includes(selected.id)} loading={loading} onBack={() => setSelected(null)} onRegister={() => register(selected)} /> : page === 'discover' ? <>
        <section className="hero">
          <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR CAMPUS, YOUR COMMUNITY</div><h1>Make room for<br />something <span>great.</span></h1><p>Find your people. Learn something new. Make this semester one to remember.</p><button className="hero-cta" onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}>Explore what’s on <ArrowDown size={16} /></button><div className="hero-social"><div className="avatar-stack"><i>J</i><i>M</i><i>A</i><i>K</i></div><span><strong>2,400+</strong> students found their thing</span></div></div>
          <div className="hero-visual"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-image"><img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=88" alt="Students sharing ideas at a campus event" /></div><div className="float-card event-float"><span className="float-icon"><CalendarDays size={17}/></span><span><b>Good things are happening</b><small>All over campus this week</small></span><ArrowUpRight size={16}/></div><div className="float-card people-float"><span className="people-icon"><Users size={18}/></span><span><b>Find your people</b><small>Meet, make, belong.</small></span></div><div className="hero-spark spark-a">✳</div><div className="hero-spark spark-b">✳</div></div>
          <div className="hero-index"><span>01</span><i/> CAMPUS LIFE, MADE YOURS</div>
        </section>

        <section className="events-section" id="events">
          <div className="section-heading"><div><div className="section-kicker">A LITTLE SOMETHING FOR EVERYONE</div><h2>Find your <span>next thing.</span></h2></div><button className="text-link" onClick={() => { setCategory('All events'); setQuery('') }}>See all events <ArrowRight size={16}/></button></div>
          <div className="discover-toolbar"><label className="search-box"><Search size={19}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search events, interests, places..." aria-label="Search events"/><kbd>⌘ K</kbd></label><div className="filter-row" role="group" aria-label="Filter by category"><span className="filter-label"><Filter size={15}/> Explore</span>{categories.map(item => <button key={item} className={`filter-chip ${category === item ? 'selected' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div><button className="sort-button">Upcoming <ChevronDown size={15}/></button></div>
          {apiStatus === 'offline' && <div className="demo-banner"><span className="status-dot"/>Showing a preview — start the backend to load live events and save registrations.</div>}
          <div className="event-grid">{filteredEvents.map((event, index) => <EventCard key={event.id} event={event} index={index} registered={registeredIds.includes(event.id)} onClick={() => setSelected(event)}/>)}</div>
          {filteredEvents.length === 0 && <div className="empty-state"><span className="empty-icon"><Search/></span><h3>No events found</h3><p>Try a different search or clear your filters.</p><button className="text-link" onClick={() => { setCategory('All events'); setQuery('') }}>Clear filters <ArrowRight size={15}/></button></div>}
          {filteredEvents.length > 0 && <div className="results-footer"><span>Showing <b>{filteredEvents.length}</b> of <b>{events.length}</b> upcoming events</span><button className="load-more" onClick={() => setNotice('You’re all caught up — more events are on the way!')}>That’s everything for now <Sparkles size={15}/></button></div>}
        </section>
        <section className="community-banner"><div className="community-spark">✳</div><div><span>GOOD THINGS HAPPEN TOGETHER</span><h3>Have something in mind?</h3><p>Bring your idea to life. There’s a place for every kind of gathering here.</p></div><button onClick={() => setNotice('Organizer tools are coming soon!')}>Host an event <ArrowUpRight size={16}/></button></section>
      </> : <Registrations events={myEvents} onBrowse={() => navigate('discover')} onOpen={setSelected}/>}
    </main>
    <footer className="footer"><button className="footer-brand" onClick={() => navigate('discover')}><span className="brand-mark"><Sparkles size={15}/></span> campusconnect<i>.</i></button><span>Find your people. Make your place.</span><span>Made for campus, with <b>♥</b></span></footer>
    {notice && <div className="toast" role="status"><span className="toast-check"><Check size={15}/></span>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={16}/></button></div>}
  </div>
}

function EventCard({ event, index, registered, onClick }) {
  const meta = getEventMeta(event)
  const Icon = meta.icon || Sparkles
  return <article className={`event-card card-${meta.tone}`} style={{ '--card-delay': `${index * 90}ms` }}>
    <button className="card-image" onClick={onClick} aria-label={`View ${event.title}`}><img src={meta.image} alt=""/><span className="card-category"><Icon size={13}/>{meta.category}</span><span className="image-arrow"><ArrowUpRight size={18}/></span>{registered && <span className="registered-tag"><Check size={12}/> You’re going</span>}</button>
    <div className="card-body"><div className="card-date"><CalendarDays size={14}/>{formatDate(meta.date)}<span>·</span><Clock3 size={14}/>{meta.time.split('–')[0].trim()}</div><button className="card-title" onClick={onClick}>{event.title}<ArrowUpRight size={16}/></button><div className="card-location"><MapPin size={14}/>{meta.location}</div><div className="card-divider"/><div className="card-bottom"><div className="host"><span className="host-avatar">{meta.host.charAt(0)}</span><span>{meta.host}</span></div><span className="seats-pill">{event.capacity || '—'} spots</span></div></div>
  </article>
}

function EventDetail({ event, registered, loading, onBack, onRegister }) {
  const meta = getEventMeta(event)
  const Icon = meta.icon || Sparkles
  return <section className="detail-page"><button className="back-link" onClick={onBack}><ArrowLeft size={16}/> All events</button><div className={`detail-cover card-${meta.tone}`}><img src={meta.image} alt=""/><div className="detail-cover-shade"/><span className="detail-category"><Icon size={15}/>{meta.category}</span><div className="detail-cover-title"><span>YOU’RE INVITED</span><h1>{event.title}</h1></div></div><div className="detail-layout"><article className="detail-copy"><div className="section-kicker">ABOUT THIS EVENT</div><h2>A good day to try something new.</h2><p>{meta.description}</p><div className="detail-host"><div className="host-avatar large">{meta.host.charAt(0)}</div><div><span>HOSTED BY</span><b>{meta.host}</b></div></div></article><aside className="detail-info"><h3>Make a plan</h3><div className="info-row"><span><CalendarDays size={17}/></span><div><small>DATE</small><b>{formatDate(meta.date)}, 2026</b></div></div><div className="info-row"><span><Clock3 size={17}/></span><div><small>TIME</small><b>{meta.time}</b></div></div><div className="info-row"><span><MapPin size={17}/></span><div><small>WHERE</small><b>{meta.location}</b></div></div><div className="info-row"><span><Users size={17}/></span><div><small>CAPACITY</small><b>{event.capacity} students</b></div></div><button className={`register-button ${registered ? 'is-registered' : ''}`} disabled={registered || loading} onClick={onRegister}>{registered ? <><Check size={17}/> You’re registered</> : loading ? 'Saving your spot…' : <>Save my spot <ArrowRight size={17}/></>}</button><small className="free-note"><Sparkles size={13}/> Free for all campus students</small></aside></div></section>
}

function Registrations({ events, onBrowse, onOpen }) {
  return <section className="registrations-page"><div className="section-kicker">YOUR CAMPUS CALENDAR</div><h1>Good things<br/>are <span>on your list.</span></h1><p className="registrations-intro">All the moments you’ve signed up for, together in one place.</p>{events.length ? <><div className="my-events-head"><h2>Coming up <span>{events.length}</span></h2><span>Sorted by date <ArrowDown size={14}/></span></div><div className="my-events-list">{events.map(event => { const meta = getEventMeta(event); return <button className="my-event" key={event.id} onClick={() => onOpen(event)}><span className="my-date"><b>{new Date(`${meta.date}T12:00:00`).getDate()}</b><small>{new Date(`${meta.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}</small></span><img src={meta.image} alt=""/><span className="my-event-info"><small>{meta.category} · {meta.time}</small><b>{event.title}</b><span><MapPin size={13}/>{meta.location}</span></span><span className="going-badge"><Check size={13}/> You’re going</span><ArrowRight size={17} className="my-event-arrow"/></button> })}</div></> : <div className="empty-state registrations-empty"><span className="empty-icon"><Bookmark/></span><h3>Your next favorite memory is out there.</h3><p>Save your spot at an event and it’ll show up right here.</p><button className="primary-button" onClick={onBrowse}>Discover events <ArrowRight size={16}/></button></div>}</section>
}

export default App
