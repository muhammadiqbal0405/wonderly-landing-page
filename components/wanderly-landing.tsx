'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Compass, Globe2,
  Heart, MapPin, Menu, MessageCircle, Mountain, Plane, ShieldCheck, Sparkles,
  Star, Sun, Users, Waves, X,
} from 'lucide-react'
import { AnimatedButton, AnimatedCard, Reveal, Stagger } from '@/components/animations'

const destinations = [
  { name: 'Bali', country: 'Indonesia', category: 'Island', price: 'Rp2.850.000', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85', description: 'Temple mornings, emerald rice terraces, and slow afternoons by the sea.' },
  { name: 'Raja Ampat', country: 'Indonesia', category: 'Ocean', price: 'Rp6.400.000', image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=900&q=85', description: 'A wild archipelago of hidden coves and some of the clearest water on earth.' },
  { name: 'Swiss Alps', country: 'Switzerland', category: 'Mountain', price: 'Rp12.900.000', image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=85', description: 'Alpine trails, storybook villages, and views worth taking the long way for.' },
  { name: 'Kyoto', country: 'Japan', category: 'Culture', price: 'Rp8.250.000', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85', description: 'Lantern-lit lanes, quiet gardens, and centuries of craft and culture.' },
]

const packages = [
  { title: 'Bali, Slowly', place: 'Ubud · Uluwatu', days: '5 days / 4 nights', price: 'Rp3.500.000', rating: '4.9', category: 'Beach', image: destinations[0].image, details: 'A thoughtfully paced island escape: a private Ubud stay, a guided temple visit, a rice terrace walk, and a sunset dinner overlooking the Indian Ocean.' },
  { title: 'The Raja Ampat Edit', place: 'Raja Ampat', days: '6 days / 5 nights', price: 'Rp8.900.000', rating: '5.0', category: 'Adventure', image: destinations[1].image, details: 'Island-hop across the Dampier Strait with a local guide. Includes a homestay, boat transfers, snorkeling days, and time to do absolutely nothing.' },
  { title: 'Kyoto in Season', place: 'Kyoto · Nara', days: '5 days / 4 nights', price: 'Rp7.250.000', rating: '4.8', category: 'Culture', image: destinations[3].image, details: 'Explore Kyoto’s smaller streets with a local host, visit a traditional tea house, and take an easy day trip to Nara.' },
]

const gallery = [
  { src: destinations[0].image, alt: 'Balinese temple framed by tropical greenery', label: 'Bali, Indonesia' },
  { src: destinations[1].image, alt: 'Turquoise water surrounding a remote island', label: 'Raja Ampat, Indonesia' },
  { src: destinations[3].image, alt: 'Traditional Kyoto street and wooden architecture', label: 'Kyoto, Japan' },
  { src: destinations[2].image, alt: 'Mountain peaks above the clouds at sunrise', label: 'Swiss Alps' },
]

const faqs = [
  ['How do I book a trip?', 'Choose a destination or package and send us an inquiry. Our travel team will get back to you to confirm availability and shape the details together.'],
  ['Are accommodation and transport included?', 'Each package lists its inclusions. We’ll confirm the final itinerary, lodging, local transport, and any optional extras before you decide.'],
  ['Can you customize a trip?', 'Absolutely. Tell us your dates, group size, and the kind of trip you have in mind in the inquiry form.'],
  ['Do you offer family trips?', 'Yes. We can adapt the pace, accommodation, and activities for families and groups of different sizes.'],
  ['What is your cancellation policy?', 'Policies vary by destination and supplier. We share the full terms with your proposed itinerary before you make a commitment.'],
]

const testimonials = [
  { name: 'Maya R.', trip: 'Bali, Indonesia', quote: 'The best part was how unhurried everything felt. We came home with a camera roll full of light and a list of places to return to.', initials: 'MR' },
  { name: 'Daniel & Rina', trip: 'Kyoto, Japan', quote: 'Our guide took us down tiny lanes we never would have found alone. It felt less like a tour and more like being welcomed in.', initials: 'DR' },
  { name: 'Ari W.', trip: 'Raja Ampat, Indonesia', quote: 'Every detail was considered, but the trip still felt spontaneous. The water was unreal and the local hosts made it unforgettable.', initials: 'AW' },
]

const waNumber = '6281234567890'

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-title"><span className="eyebrow"><span />{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export default function WanderlyLanding() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [category, setCategory] = useState('All trips')
  const [selectedPackage, setSelectedPackage] = useState<(typeof packages)[number] | null>(null)
  const [activePhoto, setActivePhoto] = useState<number | null>(null)
  const [activeFaq, setActiveFaq] = useState<number | null>(0)
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()
  const heroParallax = useTransform(scrollY, [0, 650], [0, 105])
  const prefersReducedMotion = useReducedMotion()
  useMotionValueEvent(scrollY, 'change', (latest) => setIsScrolled(latest > 24))
  const filteredPackages = useMemo(() => category === 'All trips' ? packages : packages.filter((item) => item.category === category), [category])

  useEffect(() => {
    if (activePhoto === null) return
    function handlePhotoKeys(event: KeyboardEvent) {
      if (event.key === 'Escape') setActivePhoto(null)
      if (event.key === 'ArrowRight') setActivePhoto((current) => current === null ? null : (current + 1) % gallery.length)
      if (event.key === 'ArrowLeft') setActivePhoto((current) => current === null ? null : (current + gallery.length - 1) % gallery.length)
    }
    window.addEventListener('keydown', handlePhotoKeys)
    return () => window.removeEventListener('keydown', handlePhotoKeys)
  }, [activePhoto])

  function submitInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const message = [
      'Hello Wanderly! I’d like to plan a trip.',
      `Name: ${form.get('name')}`,
      `Email: ${form.get('email')}`,
      `WhatsApp: ${form.get('phone')}`,
      `Destination: ${form.get('destination')}`,
      `Travel date: ${form.get('date') || 'Flexible'}`,
      `Travelers: ${form.get('travelers')}`,
      `Note: ${form.get('message') || '—'}`,
    ].join('\n')
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="wanderly">
      <div className="announcement"><Sparkles size={14} aria-hidden="true" /> Small-group journeys, made personal <a href="#packages">Find your next escape <ArrowRight size={13} /></a></div>
      <motion.header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`} initial={prefersReducedMotion ? false : { y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
        <a className="brand" href="#home" aria-label="Wanderly home"><span className="brand-mark"><Compass size={22} /></span><span>wanderly<span className="brand-dot">.</span></span></a>
        <motion.button className="menu-toggle" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</motion.button>
        <motion.nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation" initial={false} animate={menuOpen ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
          <a onClick={() => setMenuOpen(false)} href="#destinations">Destinations</a><a onClick={() => setMenuOpen(false)} href="#packages">Our trips</a><a onClick={() => setMenuOpen(false)} href="#about">Our story</a><a onClick={() => setMenuOpen(false)} href="#faq">FAQs</a>
          <a className="nav-cta" onClick={() => setMenuOpen(false)} href="#inquiry">Plan a trip <ArrowUpRight size={15} /></a>
        </motion.nav>
      </motion.header>

      <section className="hero" id="home" aria-labelledby="hero-heading">
        <motion.img className="hero-image" src="/wanderly-hero.png" alt="A quiet island coastline in Indonesia at sunrise" initial={prefersReducedMotion ? false : { scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} style={{ y: prefersReducedMotion ? 0 : heroParallax }} />
        <div className="hero-shade" />
        <motion.div className="hero-content" initial={prefersReducedMotion ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14, delayChildren: 0.18 } } }}><motion.span className="hero-kicker" variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}><span className="live-dot" /> Go where you feel most alive</motion.span><motion.h1 id="hero-heading" variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>The world is<br />wide <em>open.</em></motion.h1><motion.p variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>Less scrolling, more stories. Find a journey that feels like yours, with the little details already taken care of.</motion.p><motion.div className="hero-actions" variants={{ hidden: { opacity: 0, scale: 0.97 }, visible: { opacity: 1, scale: 1 } }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}><motion.a className="button button-light" href="#destinations" whileHover={prefersReducedMotion ? undefined : { y: -3 }} whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}>Explore destinations <ArrowRight size={16} /></motion.a><motion.a className="hero-text-link" href="#packages" whileHover={prefersReducedMotion ? undefined : { x: 4 }}>See our journeys <span>↘</span></motion.a></motion.div></motion.div>
        <div className="hero-caption"><MapPin size={14} /> Nusa Penida, Bali <span className="caption-line" /> 8°43&apos;S 115°32&apos;E</div>
        <a className="hero-scroll" href="#destinations" aria-label="Scroll to explore destinations"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        <motion.div className="hero-note" initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }} animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -7, 0] }} transition={prefersReducedMotion ? { duration: 0.5, delay: 1.15 } : { opacity: { duration: 0.7, delay: 1.15 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.4 } }}><span className="note-avatars"><i>W</i><i>✳</i></span><span>Made for curious<br /><strong>souls like you</strong></span></motion.div>
      </section>

      <section className="intro-strip"><p><span>✳</span> A little less ordinary.</p><p>We plan the kind of trips that stay with you long after you unpack.</p><a href="#about">Get to know us <ArrowRight size={14} /></a></section>

      <section className="section destinations-section" id="destinations"><div className="section-heading-row"><SectionTitle eyebrow="Places with a pulse" title="Somewhere worth getting lost." text="A few places we can’t stop thinking about. Where will take you?" /><a className="underlined-link desktop-link" href="#packages">Browse all journeys <ArrowRight size={15} /></a></div>
        <Stagger className="destination-grid">{destinations.map((destination, index) => <AnimatedCard className={`destination-card destination-${index + 1}`} key={destination.name}><a className="destination-link" href="#inquiry" aria-label={`Ask us about ${destination.name}`}><img loading="lazy" src={destination.image} alt={`Scenery in ${destination.name}, ${destination.country}`} /><span className="destination-tag">{destination.category}</span><span className="destination-arrow"><ArrowUpRight size={18} /></span><div className="destination-info"><span>{destination.country}</span><h3>{destination.name}</h3><p>{destination.description}</p><small>Trips from <strong>{destination.price}</strong></small></div></a></AnimatedCard>)}</Stagger>
        <a className="underlined-link mobile-link" href="#packages">Browse all journeys <ArrowRight size={15} /></a>
      </section>

      <section className="packages-section" id="packages"><div className="section section-packages"><div className="section-heading-row"><SectionTitle eyebrow="A good place to start" title="Journeys, not itineraries." text="Thoughtful little escapes, with room to make them your own." /><div className="package-filters" role="group" aria-label="Filter journeys by category">{['All trips', 'Beach', 'Adventure', 'Culture'].map((option) => <AnimatedButton key={option} className={category === option ? 'filter active' : 'filter'} onClick={() => setCategory(option)} aria-pressed={category === option}>{option}</AnimatedButton>)}</div></div>
        <Stagger className="package-grid">{filteredPackages.map((item, index) => <AnimatedCard className="package-card" key={item.title} layout><button className="package-image" onClick={() => setSelectedPackage(item)} aria-label={`View details for ${item.title}`}><img loading="lazy" src={item.image} alt={`Trip scenery for ${item.title}`} />{index === 0 && <span className="popular-tag">A favorite</span>}<span className="heart-button" aria-hidden="true"><Heart size={17} /></span></button><div className="package-body"><div className="package-meta"><span><MapPin size={13} /> {item.place}</span><span className="rating"><Star size={13} fill="currentColor" /> {item.rating}</span></div><h3>{item.title}</h3><div className="package-foot"><span>{item.days}</span><span>from <strong>{item.price}</strong> <small>/ person</small></span></div><button className="package-details" onClick={() => setSelectedPackage(item)}>Explore this trip <ArrowRight size={15} /></button></div></AnimatedCard>)}</Stagger>
      </div></section>

      <section className="about-section section" id="about"><motion.div className="about-visual" initial={prefersReducedMotion ? false : { opacity: 0, x: -22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}><img loading="lazy" src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1100&q=85" alt="Travelers sharing a moment on an outdoor adventure" /><div className="about-stamp"><span>WANDER<br />A LITTLE</span><Compass size={22} /></div><div className="about-photo-caption">Good company, always included.</div></motion.div><motion.div className="about-copy" initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}><span className="eyebrow"><span /> A note from us</span><h2>Making every<br />journey <em>meaningful.</em></h2><p>We started Wanderly because the best travel stories rarely happen on a schedule. They happen when you have the space to look around, meet someone new, and take the road that wasn’t on the plan.</p><p>We’re a small team of curious travelers who care about the details, the people you meet, and leaving a place a little better than we found it.</p><a className="underlined-link" href="#inquiry">A little more about us <ArrowRight size={15} /></a><div className="about-values"><span><Globe2 /> Local people, always</span><span><Heart /> Thoughtful by nature</span></div></motion.div></section>

      <section className="why-section"><div className="section"><div className="why-header"><SectionTitle eyebrow="The Wanderly way" title="You bring the curiosity." text="We’ll take care of the rest." /><div className="why-aside">The best trips feel effortless. That doesn’t happen by accident — it happens by caring about every detail.</div></div><Stagger className="feature-grid"><AnimatedCard><span className="feature-icon"><Compass /></span><h3>Local, not touristy</h3><p>Meet the people who know the place best. Our local guides make every stop feel personal.</p></AnimatedCard><AnimatedCard><span className="feature-icon"><Sparkles /></span><h3>Thoughtfully planned</h3><p>Just enough structure to feel easy, with plenty of room for the unexpected.</p></AnimatedCard><AnimatedCard><span className="feature-icon"><ShieldCheck /></span><h3>Good value, clearly</h3><p>Honest pricing and clear inclusions. No surprises tucked into the fine print.</p></AnimatedCard><AnimatedCard><span className="feature-icon"><MessageCircle /></span><h3>Here when you need us</h3><p>A real person to help you plan, and someone in your corner while you’re away.</p></AnimatedCard></Stagger></div></section>

      <section className="testimonial-section"><div className="section testimonial-layout"><div className="testimonial-intro"><span className="eyebrow"><span /> Notes from the road</span><h2>Don’t just take<br />our <em>word for it.</em></h2><p>Every trip leaves a little something behind.</p><div className="carousel-controls"><button aria-label="Previous review" onClick={() => setTestimonialIndex((testimonialIndex + testimonials.length - 1) % testimonials.length)}><ArrowLeft size={18} /></button><button aria-label="Next review" onClick={() => setTestimonialIndex((testimonialIndex + 1) % testimonials.length)}><ArrowRight size={18} /></button><span>0{testimonialIndex + 1} <i>/</i> 0{testimonials.length}</span></div></div><motion.article className="testimonial-card" key={testimonialIndex} initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} aria-live="polite"><div className="quote-mark">“</div><div className="stars" aria-label="5 out of 5 stars"><Star /><Star /><Star /><Star /><Star /></div><blockquote>{testimonials[testimonialIndex].quote}</blockquote><div className="reviewer"><span className="reviewer-avatar">{testimonials[testimonialIndex].initials}</span><span><strong>{testimonials[testimonialIndex].name}</strong><small>{testimonials[testimonialIndex].trip} · Example review</small></span><Check className="review-check" size={18} /></div><span className="sample-note">Illustrative testimonial for this demo</span></motion.article></div></section>

      <section className="gallery-section section"><div className="section-heading-row"><SectionTitle eyebrow="Postcards we keep" title="A few frames from out there." /><a className="underlined-link desktop-link" href="#inquiry">Make your own memories <ArrowRight size={15} /></a></div><div className="gallery-grid">{gallery.map((photo, index) => <motion.button className={`gallery-tile gallery-${index + 1}`} key={photo.label} onClick={() => setActivePhoto(index)} aria-label={`View photo: ${photo.label}`} initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }} whileHover={prefersReducedMotion ? undefined : { y: -5 }}><img loading="lazy" src={photo.src} alt={photo.alt} /><span className="gallery-label">{photo.label} <ArrowUpRight size={14} /></span></motion.button>)}</div></section>

      <section className="faq-section" id="faq"><div className="section faq-layout"><div className="faq-heading"><SectionTitle eyebrow="Good to know" title="A few things you might be wondering." text="Something else on your mind? We’re always happy to chat." /><a className="underlined-link" href="#inquiry">Ask us anything <ArrowRight size={15} /></a></div><div className="faq-list">{faqs.map(([question, answer], index) => <article className={`faq-item ${activeFaq === index ? 'faq-open' : ''}`} key={question}><h3><button aria-expanded={activeFaq === index} onClick={() => setActiveFaq(activeFaq === index ? null : index)}>{question}<motion.span className="faq-plus" animate={{ rotate: activeFaq === index ? 45 : 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}>{activeFaq === index ? '−' : '+'}</motion.span></button></h3><AnimatePresence initial={false}>{activeFaq === index && <motion.p initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>{answer}</motion.p>}</AnimatePresence></article>)}</div></div></section>

      <section className="inquiry-section" id="inquiry"><div className="inquiry-image"><img loading="lazy" src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85" alt="Mountain landscape in soft evening light" /><div className="inquiry-overlay" /><div className="inquiry-image-copy"><span>Ready when you are</span><h2>Let’s find your<br /><em>somewhere.</em></h2><p>No pressure, just a good place to start.</p></div></div><Reveal className="inquiry-form-wrap"><span className="eyebrow"><span /> Your next chapter</span><h2>Tell us a little<br />about your trip.</h2><p>We’ll get back to you with ideas, not a sales pitch.</p><form className="inquiry-form" onSubmit={submitInquiry}><div className="form-row"><label>Your name<input name="name" type="text" placeholder="Alex Morgan" required minLength={2} maxLength={80} /></label><label>Email address<input name="email" type="email" placeholder="alex@email.com" required maxLength={254} /></label></div><div className="form-row"><label>WhatsApp number<input name="phone" type="tel" placeholder="+62 812 3456 7890" required minLength={7} maxLength={24} /></label><label>Where to?<select name="destination" defaultValue="" required><option value="" disabled>Choose a place</option>{destinations.map((destination) => <option key={destination.name}>{destination.name}</option>)}<option>Somewhere else</option></select></label></div><div className="form-row"><label>When are you thinking?<input name="date" type="date" /></label><label>How many travelers?<select name="travelers" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select></label></div><label>A little more about it<textarea name="message" rows={3} placeholder="The kind of trip you’re dreaming about…" maxLength={500} /></label><button className="button button-primary" type="submit">Send an inquiry on WhatsApp <ArrowRight size={16} /></button><small className="form-note">This opens WhatsApp with your message ready to send. Your inquiry isn’t sent until you press send there.</small><small className="demo-contact-note">Demo contact number — replace with your agency’s WhatsApp before launch.</small></form></Reveal></section>

      <footer className="site-footer"><div className="footer-top"><div className="footer-brand"><a className="brand" href="#home"><span className="brand-mark"><Compass size={22} /></span><span>wanderly<span className="brand-dot">.</span></span></a><p>Go a little further.<br />Come back a little different.</p></div><div className="footer-links"><div><strong>Find your way</strong><a href="#destinations">Destinations</a><a href="#packages">Our journeys</a><a href="#about">Our story</a></div><div><strong>Say hello</strong><a href="#inquiry">Plan a trip</a><a href="#faq">FAQs</a><a href={`https://wa.me/${waNumber}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={12} /></a></div><div><strong>Follow along</strong><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12} /></a><a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest <ArrowUpRight size={12} /></a></div></div></div><div className="footer-bottom"><span>© 2026 Wanderly Travel Co.</span><span>Made for the long way around <span className="footer-star">✳</span></span><a href="#home">Back to top ↑</a></div></footer>

      <AnimatePresence>{selectedPackage && <motion.div className="modal-backdrop" role="presentation" initial={prefersReducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.25 }} onClick={() => setSelectedPackage(null)}><motion.section className="trip-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label="Close trip details" onClick={() => setSelectedPackage(null)}><X /></button><img src={selectedPackage.image} alt={`Scenery for ${selectedPackage.title}`} /><div className="modal-content"><span className="eyebrow"><span /> {selectedPackage.place}</span><h2 id="modal-title">{selectedPackage.title}</h2><p>{selectedPackage.details}</p><div className="modal-facts"><span><Sun /> {selectedPackage.days}</span><span><Users /> Small group</span><span><Mountain /> Local guide</span></div><div className="modal-bottom"><span>From <strong>{selectedPackage.price}</strong> <small>/ person</small></span><a className="button button-primary" href="#inquiry" onClick={() => setSelectedPackage(null)}>Ask about this trip <ArrowRight size={15} /></a></div></div></motion.section></motion.div>}</AnimatePresence>
      <AnimatePresence>{activePhoto !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={`Photo: ${gallery[activePhoto].label}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActivePhoto(null)}><button className="lightbox-close" aria-label="Close photo" onClick={() => setActivePhoto(null)}><X /></button><button className="lightbox-prev" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setActivePhoto((activePhoto + gallery.length - 1) % gallery.length) }}><ArrowLeft /></button><figure onClick={(event) => event.stopPropagation()}><img src={gallery[activePhoto].src} alt={gallery[activePhoto].alt} /><figcaption>{gallery[activePhoto].label}</figcaption></figure><button className="lightbox-next" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setActivePhoto((activePhoto + 1) % gallery.length) }}><ArrowRight /></button></motion.div>}</AnimatePresence>
    </main>
  )
}
