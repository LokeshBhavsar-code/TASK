import { useEffect, useState } from 'react'
import logo from './logo.svg'
import about from './about.svg'
import teamPortrait from './team-placeholder.svg'
import technologyVisual from './technology-placeholder.svg'
import teamAnil from './assets/team-anil.jpg'
import teamMember1 from './assets/team-member-1.jpg'
import teamMember2 from './assets/team-member-2.jpg'
import clientAvatar from './assets/client-avatar.jpg'
import { services } from './data'

const PHONE = '+91 88883 32255'
const MAIL = 'contact@a2mtechmedia.com'
const WA = 'https://wa.me/918888332255?text=Hi%20A2M%2C%20I%20want%20to%20know%20more'
const ADDRESS = 'Office No 24, 2nd Floor, The Jewel of Pimpri, A Wing, Kamala Cross Road, Pimpri-Chinchwad, Pune 411018'
const HOURS = 'Monday - Saturday, 9:30 AM - 6:30 PM'

const nav = [
  ['', 'Home'],
  ['about', 'About Us'],
  ['services', 'Service'],
  ['team', 'Our Team'],
  ['contact', 'Contact'],
]

function useHashRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '')
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const change = () => {
      setRoute(read())
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setMenuOpen(false)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  return [route, setRoute]
}

let setMenuOpen = () => {}

function Header({ page }) {
  const [open, setOpen] = useState(false)
  setMenuOpen = () => setOpen(false)
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-group"><b>Location</b><span>Office No 24, The Jewel of Pimpri, Pune</span></div>
          <div className="topbar-group"><b>Email</b><a href={`mailto:${MAIL}`}>{MAIL}</a></div>
          <div className="topbar-group topbar-phone"><b>Phone</b><a href="tel:+918888332255">{PHONE}</a></div>
        </div>
      </div>
      <div className="container mainbar">
        <a className="brand" href="#/" aria-label="A2M Techmedia home"><img src={logo} alt="A2M Techmedia" /></a>
        <button className="hamburger" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          {nav.map(([path, label]) => (
            <a key={label} className={(page || '') === path ? 'active' : ''} href={`#/${path}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="button header-button" href="#/contact">Get In Touch</a>
        {open && <div className="mobile-contact"><a href="tel:+918888332255">{PHONE}</a><a href={`mailto:${MAIL}`}>{MAIL}</a></div>}
      </div>
    </header>
  )
}

function Footer() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [showBackToTop, setShowBackToTop] = useState(false)
  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 300)
    window.addEventListener('scroll', updateVisibility, { passive: true })
    updateVisibility()
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])
  const submit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    if (!form.get('name')?.trim() || !form.get('email')?.trim() || !form.get('subject')?.trim()) {
      setError('Please complete every field.')
      setSubmitted(false)
      return
    }
    setError('')
    setSubmitted(true)
    event.currentTarget.reset()
  }
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img className="footer-logo" src={logo} alt="A2M Techmedia" />
          <p>A practical communication partner helping businesses connect, automate and grow.</p>
          <div className="consultation"><img className="consultation-photo" src={teamAnil} alt="Anil Mane" /><div><span>Need Help?</span><strong>Free Consultation</strong></div></div>
        </div>
        <div>
          <h3>Get In Touch</h3>
          <div className="footer-rule" />
          <p><b>Location</b><br />{ADDRESS}</p>
          <p><b>Phone</b><br /><a href="tel:+918888332255">{PHONE}</a></p>
          <p><b>Email</b><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p>
        </div>
        <div>
          <h3>Email Us</h3>
          <div className="footer-rule" />
          <form className="footer-form" onSubmit={submit} noValidate>
            <input name="name" placeholder="Enter Your Name" aria-label="Name" required />
            <input name="email" type="email" placeholder="Enter Your Email" aria-label="Email" required />
            <input name="subject" placeholder="Enter Your Subject" aria-label="Subject" required />
            {error && <p className="form-error" role="alert">{error}</p>}
            {submitted && <p className="form-success" role="status">Ready to send. Connect a form service to deliver submissions.</p>}
            <button className="button" type="submit">Submit</button>
          </form>
        </div>
        <div>
          <h3>Essentials</h3>
          <div className="footer-rule" />
          <div className="footer-links">{nav.map(([path, label]) => <a key={label} href={`#/${path}`}>{label}</a>)}</div>
        </div>
      </div>
      <div className="bottom-bar">
        <div className="container bottom-inner">
          <p>© {new Date().getFullYear()} A2M Techmedia. All Rights Reserved.</p>
          <div className="socials" aria-label="Social media"><a href="#/" aria-label="Facebook">f</a><a href="#/" aria-label="LinkedIn">in</a><a href="#/" aria-label="Instagram">ig</a><a href="#/" aria-label="YouTube">▶</a></div>
        </div>
      </div>
      {showBackToTop && <a className="back-top" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} aria-label="Back to top">↑</a>}
    </footer>
  )
}

function PageBanner({ title }) {
  return <section className="page-banner"><div className="container breadcrumb"><a href="#/">Home</a><span>›</span><strong>{title}</strong></div></section>
}

function Newsletter() {
  const [message, setMessage] = useState('')
  const submit = (event) => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage('Please enter a valid email address.')
      return
    }
    setMessage('Thanks. Newsletter delivery needs an email service to be connected.')
    event.currentTarget.reset()
  }
  return <section className="newsletter"><div className="container newsletter-inner"><div><h2>Join Our Mailing List</h2><p>Get practical news and product updates in your inbox.</p></div><form onSubmit={submit} noValidate><input name="email" type="email" placeholder="Your email address" aria-label="Newsletter email" required /><button className="button" type="submit">Sign up</button></form>{message && <p className="newsletter-message" role="status">{message}</p>}</div></section>
}

function Home() {
  const [tab, setTab] = useState('SMS')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const demos = {
    SMS: 'Your order #2041 has shipped.',
    WhatsApp: 'Hello Priya! Your appointment is confirmed.',
    RCS: 'Explore our new collection. Tap to browse.',
    IVR: 'Press 1 for Sales or 2 for Support.',
  }
  const submit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (!data.get('name')?.trim() || !data.get('email')?.trim() || !data.get('subject')?.trim()) {
      setError('Please complete all appointment fields.')
      setSubmitted(false)
      return
    }
    setError('')
    setSubmitted(true)
  }
  return <>
    <section className="home-hero">
      <div className="container home-hero-grid">
        <div className="hero-copy">
          <div className="hero-copy-inner"><span className="eyebrow">Communication solutions</span><h1>Transform the way<br />your business<br />connects</h1><p>Reliable messaging, automation and customer engagement tools built for growing teams.</p><a className="button" href="#/contact">Enroll Now</a></div>
        </div>
        <div className="hero-form-panel">
          <span className="hero-form-label">We are here to help you</span><h2>Book an Appointment</h2>
          <form onSubmit={submit} noValidate>
            <label><span>Name</span><input name="name" placeholder="Enter your name" required /></label>
            <label><span>Email</span><input name="email" type="email" placeholder="Enter your email" required /></label>
            <label><span>Subject</span><input name="subject" placeholder="How can we help?" required /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            {submitted && <p className="form-success" role="status">Appointment request ready. Connect a CRM or email service to deliver it.</p>}
            <button className="button" type="submit">Submit</button>
          </form>
        </div>
        <div className="hero-image" aria-label="Technology communication preview"><img src={about} alt="Connected communication channels" /></div>
      </div>
    </section>

    <section className="brands container" aria-label="Partner logos">
      <span className="placeholder-logo">Brand 365</span><span className="placeholder-logo">Online Neta</span><span className="placeholder-logo">A2M Techmedia</span>
    </section>

    <section className="section about-section">
      <div className="container split">
        <div className="experience-image"><img src={about} alt="A2M communication platform" /><div className="experience-badge"><strong>7+</strong><span>Years of Experience</span></div></div>
        <div><span className="eyebrow">Transform Business</span><h2>Communication solutions that keep customers engaged</h2><p>We help organisations improve customer journeys with secure, adaptable communication tools.</p><ul className="check-grid">{services.slice(0, 6).map((service) => <li key={service.id}>{service.name}</li>)}</ul><a className="button whatsapp" href={WA} target="_blank" rel="noreferrer">WhatsApp us</a></div>
      </div>
    </section>

    <section className="section cost-section">
      <div className="container split">
        <div><span className="eyebrow">Smarter operations</span><h2>Reduce cost and limit liability with the right solutions</h2><p>Adaptable platforms let your team automate routine work while staying involved in every important conversation.</p></div>
        <div className="business-card"><span className="eyebrow">For Businesses</span><h3>Purpose-built for your workflow</h3><p>Automate customer interactions and improve operational efficiency.</p><a className="button" href="#/contact">Contact us</a><div className="signature">AM</div><strong>Anil Mane</strong><small>Founder and Director</small></div>
      </div>
    </section>

    <section className="section">
      <div className="container"><div className="section-heading"><span className="eyebrow">What we offer</span><h2>Our Services</h2></div><div className="home-services">{services.slice(0, 6).map((service) => <a className="home-service" key={service.id} href={`#/services/${service.id}`}><div className="home-service-image"><img src={service.icon} alt="" /></div><h3>{service.name}</h3><p>{service.text}</p></a>)}</div></div>
    </section>

    <section className="trust-strip"><div className="container trust-inner"><span className="eyebrow">Proven partnership</span><h2>Trusted, Happy &amp; Satisfied Businesses</h2><div className="trust-metrics"><div><strong>7+</strong><span>Years Experience</span></div><div><strong>6</strong><span>Service Categories</span></div><div><strong>24/7</strong><span>Platform Support</span></div></div></div></section>

    <section className="section testimonial-section"><div className="container split testimonial-grid"><div><span className="eyebrow">Testimonials</span><h2>What our clients say</h2><p>Trusted by growing businesses across Pune and India for reliable, fast customer communication.</p></div><article className="testimonial-card"><img className="testimonial-photo" src={clientAvatar} alt="Rajesh Kulkarni" loading="lazy" /><blockquote>“Their team made our customer communication simpler, faster and easier to manage.”</blockquote><strong>Rajesh Kulkarni</strong><span>Operations Director, FinServe Pune</span></article></div></section>
  </>
}

function About() {
  return <>
    <PageBanner title="About Us" />
    <section className="section about-intro"><div className="container about-layout">
      <div className="about-copy"><span className="eyebrow">We are</span><h1>A2M Techmedia</h1><div className="since-line"><span className="india-mark">🇮🇳</span><p><strong>Since 2018,<br />Operating in Pune and Pan India.</strong></p></div><p>Welcome to A2M Techmedia - transforming communication for business. At A2M Techmedia, we specialize in innovative solutions designed to empower businesses and enhance engagement. Whether you need Bulk SMS, SMS API integration, SMPP connectivity, IVR systems, or RCS services, A2M Techmedia offers comprehensive tools to simplify communication and connect with customers effectively.</p></div>
      <img className="about-portrait" src={teamPortrait} alt="Team member placeholder" />
      <img className="about-technology" src={technologyVisual} alt="Technology solutions placeholder" />
    </div></section>
    <section className="feature-band"><div className="container feature-grid"><article><div className="feature-icon">01</div><h3>Tailored Support</h3><p>Solutions shaped around your team, customer base and daily operations.</p></article><article><div className="feature-icon">02</div><h3>Flexible Policies</h3><p>Clear, adaptable plans that can grow with changing business requirements.</p></article><a className="button" href="#/services">Explore Services</a></div></section>
    <section className="section"><div className="container split"><div className="collage"><img src={about} alt="Company communication" /><img src={logo} alt="A2M brand" /></div><div><span className="eyebrow">Built around people</span><h2>Make every customer conversation count</h2><p>Technology is only valuable when it is easy to use and delivers a clear result. We focus on both.</p></div></div></section>
    <section className="section lavender"><div className="container"><div className="section-heading"><span className="eyebrow">Our direction</span><h2>Stand Out From The Rest</h2></div><div className="three-column"><article><h3>Mission</h3><p>Help businesses communicate quickly, consistently and with measurable impact.</p></article><article><h3>Core Values</h3><ul>{['Trust', 'Reliability', 'Responsiveness', 'Continuous improvement', 'Customer focus'].map((v) => <li key={v}>{v}</li>)}</ul></article><article><h3>Vision</h3><p>Become a trusted communication technology partner for organisations across India.</p></article></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Why us</span><h2>Strengths that support growth</h2></div><div className="strength-grid">{['Affordable', 'Knowledge', 'Saves Time', 'Fast & Quality', 'Experienced'].map((item, i) => <article key={item}><span>{i + 1}</span><h3>{item}</h3></article>)}</div><a className="button" href="tel:+918888332255">Call for Free Consultation</a></div></section>
    <section className="section lavender"><div className="container"><div className="section-heading"><span className="eyebrow">Why choose us</span><h2>Practical support at every step</h2></div><div className="three-column">{[
      ['01', 'Responsive Service', 'Clear communication and timely support for every requirement.'],
      ['02', 'Scalable Solutions', 'Tools that can expand alongside your customer base and operations.'],
      ['03', 'Business Focus', 'Implementation shaped around measurable, everyday outcomes.'],
    ].map(([number, title, text]) => <article key={title}><div className="feature-icon">{number}</div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Leadership</span><h2>Meet the team</h2></div><div className="team-grid">{[
      [teamAnil, 'Anil Mane', 'Founder and Director'],
      [teamMember1, 'Priya Deshmukh', 'Head of Client Success'],
      [teamMember2, 'Rohan Patil', 'Solutions Architect'],
    ].map(([photo, name, role]) => <article className="team-card" key={name}><div className="team-photo"><img src={photo} alt={name} loading="lazy" /></div><h3>{name}</h3><p>{role}</p><a href="#/contact">View Profile</a></article>)}</div></div></section>
  </>
}

function ServicesPage({ id }) {
  const service = services.find((item) => item.id === id)
  if (!service) return <>
    <PageBanner title="Service" />
    <section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Our expertise</span><h1>Our Services</h1></div><div className="service-grid">{services.map((item) => <a className="service-card" href={`#/services/${item.id}`} key={item.id}><div><img src={item.icon} alt="" /></div><h2>{item.name}</h2><p>{item.text}</p><span>Read More ›</span></a>)}</div></div></section>
  </>
  return <>
    <PageBanner title={service.name} />
    <section className="section"><div className="container detail-layout"><article><span className="eyebrow">Service detail</span><h1>{service.name}</h1><p className="detail-intro">{service.text} It is designed to give teams greater control, visibility and confidence in every customer interaction.</p><h2>Key Features</h2><div className="feature-box-grid">{service.points.map((point, i) => <div className="feature-box" key={point}><span>{i + 1}</span><h3>{point}</h3></div>)}</div><img className="detail-image" src={service.icon} alt={`${service.name} illustration`} /><h2>Ideal For</h2><ul className="check-list">{service.points.map((point) => <li key={point}>{point}</li>)}</ul><h2>Benefits</h2><div className="benefit-grid"><article><h3>Improve response time</h3><p>Reach customers quickly with clear, timely communication.</p></article><article><h3>Reduce manual work</h3><p>Use repeatable workflows to keep daily operations organised.</p></article><article><h3>Build customer trust</h3><p>Deliver consistent information across every interaction.</p></article></div></article>
      <aside className="detail-sidebar"><h2>Other Services</h2>{services.filter((item) => item.id !== service.id).slice(0, 5).map((item) => <a key={item.id} href={`#/services/${item.id}`}>{item.name}<span>›</span></a>)}<a className="button sidebar-brochure" href={`mailto:${MAIL}?subject=Brochure%20Request%20-%20${encodeURIComponent(service.name)}`}>Request Brochure</a><div className="question-card"><span>Have Questions?</span><h3>Talk to our team</h3><a href="tel:+918888332255">{PHONE}</a><a href={`mailto:${MAIL}`}>{MAIL}</a><a className="button" href="#/contact">Book Appointment</a></div></aside>
    </div></section>
  </>
}

function Team() {
  const team = [
    { name: 'Anil Mane', role: 'Founder and Director', photo: teamAnil },
    { name: 'Priya Deshmukh', role: 'Head of Client Success', photo: teamMember1 },
    { name: 'Rohan Patil', role: 'Solutions Architect', photo: teamMember2 },
  ]
  return <>
    <PageBanner title="Our Team" />
    <section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">People behind the platform</span><h1>Our Team</h1></div><div className="team-grid">{team.map((person) => <article className="team-card" key={person.name}><div className="team-photo"><img src={person.photo} alt={person.name} loading="lazy" /><div className="team-social"><a href="#/" aria-label="LinkedIn">in</a><a href={`mailto:${MAIL}`} aria-label="Email">@</a></div></div><h2>{person.name}</h2><p>{person.role}</p><a href="#/contact">View Profile</a></article>)}</div></div></section>
  </>
}

function Contact() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const submit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name')?.trim()
    const email = form.get('email')?.trim()
    const subject = form.get('subject')?.trim()
    const message = form.get('message')?.trim()
    if (!name || !email || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please complete every field with a valid email address.')
      setSent(false)
      return
    }
    setError('')
    setSent(true)
    event.currentTarget.reset()
  }
  return <>
    <PageBanner title="Contact" />
    <section className="section"><div className="container contact-layout"><div><span className="eyebrow">Send an enquiry</span><h1>How can we help?</h1><form className="contact-form" onSubmit={submit} noValidate><label>Name<input name="name" placeholder="Enter your name" required /></label><label>Email<input name="email" type="email" placeholder="Enter your email" required /></label><label>Subject<input name="subject" placeholder="What is this about?" required /></label><label>Message<textarea name="message" rows="5" placeholder="Tell us about your requirements" required /></label>{error && <p className="form-error" role="alert">{error}</p>}{sent && <p className="form-success" role="status">Thank you. Your enquiry is ready; a form backend is required to deliver it. Email or WhatsApp us for immediate assistance.</p>}<button className="button" type="submit">Submit Enquiry</button></form></div><aside className="contact-details"><span className="eyebrow">Reach our expert team</span><h2>We would love to hear from you</h2><p><b>Address</b><br />{ADDRESS}</p><p><b>Phone</b><br /><a href="tel:+918888332255">{PHONE}</a></p><p><b>Email</b><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p><p><b>Hours</b><br />{HOURS}</p><div className="socials"><a href="#/" aria-label="Facebook">f</a><a href="#/" aria-label="LinkedIn">in</a><a href="#/" aria-label="Instagram">ig</a><a href="#/" aria-label="YouTube">▶</a></div></aside></div></section>
    <iframe className="map" title="A2M Techmedia location" src="https://www.google.com/maps?q=The+Jewel+of+Pimpri,+Pune&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
  </>
}

export default function App() {
  const [route] = useHashRoute()
  const [page, id] = route.split('/')
  const Page = { about: About, team: Team, contact: Contact, services: ServicesPage }[page]
  return <>
    <Header page={page || ''} />
    <main>{Page ? <Page id={id} /> : <Home />}</main>
    <Newsletter />
    <Footer />
  </>
}
