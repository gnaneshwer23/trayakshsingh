import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  Instagram,
  Youtube,
  Github,
  Linkedin,
  Sparkles,
  HeartHandshake,
  Clapperboard,
  Menu,
  X,
} from 'lucide-react';

export default function App() {
  const reducedMotion = useReducedMotion();

  const fadeUp = useMemo(
    () => ({
      initial: { opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: '-48px' },
      transition: { duration: reducedMotion ? 0.01 : 0.7, ease: 'easeOut' as const },
    }),
    [reducedMotion],
  );

  const navTransition = reducedMotion ? { duration: 0.01 } : { duration: 0.5, delay: 1.8 };

  const heroDelayBase = reducedMotion ? 0 : 2;

  const [loading, setLoading] = useState(true);
  const [navShrunken, setNavShrunken] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    const delay = reducedMotion ? 400 : 1800;
    const timer = setTimeout(() => setLoading(false), delay);
    const handleScroll = () => {
      setNavShrunken(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    if (mobileNavOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileNavOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setFormStatus('success');
        form.reset();
        setTimeout(() => setFormStatus('idle'), 3500);
      }
    } catch (error) {
      console.error('Submission failed', error);
    }
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Profile', href: '#profile' },
    { label: 'Contact', href: '#contact' },
  ] as const;

  const specialtyChips = [
    { title: 'On-camera calm', detail: 'Settle-in time and pacing planned around newborn-friendly sessions.' },
    { title: 'Expressive presence', detail: 'Natural engagement that reads well on digital and print.' },
    { title: 'Brand-safe sessions', detail: 'Guardian-led shoots with safeguarding and breaks first.' },
    { title: 'UK & nearby travel', detail: 'Open to metropolitan London work and sensible travel days.' },
  ];

  const skills = [
    { name: 'Editorial storytelling', percent: 'Strong', tint: 'blue' as const },
    { name: 'Commercial / digital ads', percent: 'Ready', tint: 'green' as const },
    { name: 'Apparel & lifestyle', percent: 'Focus', tint: 'teal' as const },
    { name: 'Catalogue & packaging', percent: 'Open', tint: 'blue' as const },
  ];

  const galleryPhotos = [
    {
      src: '/images/eight-months.png',
      alt: 'Trayaksh celebrating eight months with a styled milestone cake, teddy bear props, and soft studio lighting',
      cat: 'Milestone',
      title: 'Eight-month studio set',
      blurb: 'Styled milestone portrait with props, balloons, and warm natural light.',
      featured: true,
    },
    {
      src: '/images/tummy-time.png',
      alt: 'Trayaksh smiling during tummy time on a patterned blanket',
      cat: 'Lifestyle',
      title: 'Morning tummy time',
      blurb: 'Bright, candid expression work ideal for parenting and nursery brands.',
      featured: true,
    },
    {
      src: '/images/tommy-hilfiger.png',
      alt: 'Trayaksh seated on a sofa wearing a navy Tommy Hilfiger sweatshirt',
      cat: 'Apparel',
      title: 'Tommy Hilfiger loungewear',
      blurb: 'Relaxed seated pose with clear logo visibility and natural window light.',
      featured: true,
    },
    {
      src: '/images/hastings-editorial.png',
      alt: 'Trayaksh laughing outdoors in a GAP hoodie at Hastings Contemporary',
      cat: 'Editorial',
      title: 'Hastings coastal editorial',
      blurb: 'Location-led storytelling with wind movement and authentic joy.',
      featured: true,
    },
    {
      src: '/images/coastal-lifestyle.png',
      alt: 'Trayaksh held at a coastal viewpoint overlooking the sea',
      cat: 'Outdoor',
      title: 'Coastal family lifestyle',
      blurb: 'Seaside backdrop with guardian-led framing for travel and lifestyle briefs.',
      featured: true,
    },
    {
      src: '/images/outdoor-puffer.png',
      alt: 'Trayaksh held outdoors in a blue Adidas puffer jacket on a sunny day',
      cat: 'Apparel',
      title: 'Cold-weather outerwear',
      blurb: 'Daylight outerwear styling with strong brand colour blocking.',
      featured: true,
    },
    {
      src: '/images/home-lifestyle.png',
      alt: 'Trayaksh at home in a patterned sleeveless top with a guardian',
      cat: 'Lifestyle',
      title: 'At-home candid',
      blurb: 'Domestic setting with soft window light and natural interaction.',
      featured: false,
    },
    {
      src: '/images/family-celebration.png',
      alt: 'Trayaksh with family gathered around a celebration cake indoors',
      cat: 'Editorial',
      title: 'Family celebration',
      blurb: 'Warm indoor group moment suited to gifting and seasonal campaigns.',
      featured: false,
    },
    {
      src: '/images/birthday-candid.png',
      alt: 'Trayaksh reaching toward a birthday cake with a number seven candle',
      cat: 'Product',
      title: 'Birthday milestone candid',
      blurb: 'In-motion celebration energy with product-forward cake styling.',
      featured: false,
    },
  ] as const;

  const projectCards = galleryPhotos.filter((photo) => photo.featured);
  const galleryGrid = galleryPhotos;

  const aboutHighlights = [
    {
      Icon: Sparkles,
      title: 'Campaign presence',
      text: 'Framed for hero moments without relying on stills — temperament-led direction.',
    },
    {
      Icon: HeartHandshake,
      title: 'Guardian partnering',
      text: 'Briefs routed through carers with transparent scheduling and safeguarding first.',
    },
    {
      Icon: Clapperboard,
      title: 'Production-ready',
      text: 'Comfortable pacing for commercial sets, tabletop, or editorial rotation days.',
    },
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            role="status"
            aria-live="polite"
            aria-label="Loading portfolio"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.05 : 0.6 }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-[#fbfdff] via-white to-teal-light/40"
          >
            <div className="grain-overlay pointer-events-none absolute inset-0 opacity-80" aria-hidden />
            <div className="font-serif text-3xl font-bold tracking-tight text-blue-deep">
              Trayaksh <span className="text-green-mid">Singh</span>
            </div>
            <div className="h-[2px] w-[200px] overflow-hidden rounded-full bg-grey-light">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{
                  duration: reducedMotion ? 0.05 : 1.6,
                  ease: 'easeInOut',
                }}
                className="h-full bg-linear-to-r from-blue-mid to-green-mid"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`min-h-screen bg-white transition-opacity duration-700 ${
          loading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <header className="contents">
          <motion.nav
            initial={{ y: reducedMotion ? 0 : -100 }}
            animate={{ y: 0 }}
            transition={navTransition}
            aria-label="Primary"
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-grey-light bg-white/92 px-6 backdrop-blur-xl transition-all duration-300 md:px-[60px] ${
              navShrunken ? 'h-14 shadow-md' : 'h-[68px]'
            }`}
          >
            <a
              href="#home"
              className="flex items-center gap-2.5 font-serif text-[18px] font-bold outline-none hover:text-blue-deep"
            >
              <span className="h-2 w-2 rounded-full bg-linear-to-br from-blue-mid to-green-mid" aria-hidden />
              Trayaksh Singh
            </a>

            <ul className="hidden gap-9 md:flex">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative py-2 text-[12px] font-medium tracking-[0.16em] text-grey-mid uppercase transition-colors hover:text-black"
                  >
                    {item.label}
                    <span className="absolute right-0 bottom-0 left-0 h-[1.5px] origin-left scale-x-0 transform bg-blue-mid transition-transform group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 md:gap-0">
              <a
                href="#contact"
                className="touch-manipulation rounded-[4px] bg-blue-deep px-4 py-3 text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(14,77,122,0.25)] md:hidden min-h-11 min-w-11 inline-flex items-center justify-center"
                aria-label="Book a shoot — go to contact form"
              >
                Book
              </a>
              <a
                href="#contact"
                className="hidden rounded-[4px] bg-blue-deep px-[26px] py-2.5 text-[12px] font-medium tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(14,77,122,0.25)] md:inline-flex touch-manipulation items-center justify-center min-h-11"
              >
                Book a shoot
              </a>
              <button
                type="button"
                className="touch-manipulation md:hidden inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-grey-light bg-white text-blue-deep shadow-sm transition-colors hover:border-blue-border hover:bg-blue-light"
                aria-expanded={mobileNavOpen}
                aria-controls="mobile-navigation-panel"
                onClick={() => setMobileNavOpen((o) => !o)}
              >
                {mobileNavOpen ? <X className="size-6" strokeWidth={1.75} aria-hidden /> : <Menu className="size-6" strokeWidth={1.75} aria-hidden />}
                <span className="sr-only">{mobileNavOpen ? 'Close menu' : 'Open menu'}</span>
              </button>
            </div>
          </motion.nav>

          {mobileNavOpen && (
            <div className="fixed inset-0 z-40 md:hidden" role="presentation">
              <button
                type="button"
                tabIndex={-1}
                aria-hidden
                className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
                onClick={() => setMobileNavOpen(false)}
              />
              <div
                id="mobile-navigation-panel"
                role="dialog"
                aria-modal="true"
                aria-label="Site sections"
                className="absolute top-[68px] right-0 bottom-0 flex w-[min(100%,22rem)] flex-col border-l border-grey-light bg-white shadow-2xl"
              >
                <nav aria-label="Mobile primary" className="flex flex-1 flex-col gap-1 overflow-y-auto p-5 pb-8">
                  <ul className="flex flex-col gap-1">
                    {navLinks.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="touch-manipulation flex min-h-12 items-center rounded-lg px-4 text-[13px] font-semibold tracking-[0.14em] text-grey-mid uppercase transition-colors hover:bg-blue-light hover:text-blue-deep"
                          onClick={() => setMobileNavOpen(false)}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="touch-manipulation mt-4 inline-flex min-h-12 items-center justify-center rounded-[4px] bg-blue-deep px-6 text-[12px] font-semibold tracking-[0.18em] text-white uppercase"
                    onClick={() => setMobileNavOpen(false)}
                  >
                    Book a shoot
                  </a>
                </nav>
              </div>
            </div>
          )}
        </header>

        <main id="main-content">
          {/* Hero */}
          <section
            id="home"
            aria-labelledby="hero-heading"
            className="relative overflow-hidden border-b border-grey-light pt-[68px]"
          >
            <div className="pointer-events-none absolute inset-0 grain-overlay opacity-70" aria-hidden />
            <div
              className="pointer-events-none absolute top-24 right-[8%] h-72 w-72 rounded-full bg-linear-to-br from-blue-light/65 to-transparent blur-3xl md:right-[38%]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute bottom-20 left-[6%] h-56 w-56 rounded-full bg-linear-to-br from-green-light/60 to-transparent blur-3xl"
              aria-hidden
            />

            <div className="relative z-[1] mx-auto grid min-h-[min(100vh,920px)] max-w-[1320px] grid-cols-1 items-center gap-12 px-8 py-[4.25rem] md:min-h-[calc(100dvh-68px)] md:grid-cols-[minmax(0,1fr)_minmax(280px,400px)] md:gap-x-16 md:gap-y-12 md:px-[80px] md:py-[4.75rem]">
              <div className="flex min-w-0 flex-col justify-center md:max-w-[640px] md:pr-2">
                <motion.div
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: heroDelayBase, duration: reducedMotion ? 0.05 : 0.6 }}
                  className="mb-[1.625rem] flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-blue-mid uppercase"
                >
                  <span className="h-[1.5px] w-9 bg-blue-mid" aria-hidden />
                  Baby model · London, UK
                </motion.div>

                <motion.h1
                  id="hero-heading"
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: heroDelayBase + (reducedMotion ? 0 : 0.15),
                    duration: reducedMotion ? 0.05 : 0.6,
                  }}
                  className="mb-[0.65rem] font-serif text-[clamp(44px,5vw,72px)] font-bold leading-[1.055] tracking-tight"
                >
                  <span className="block text-blue-deep">
                    Trayaksh
                    <span className="text-green-deep"> Singh</span>
                  </span>
                  <span className="font-cormorant mt-[0.35rem] block text-[clamp(25px,2.95vw,40px)] font-light text-teal not-italic">
                    Warmth, calm energy, editorial polish
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: heroDelayBase + (reducedMotion ? 0 : 0.3),
                    duration: reducedMotion ? 0.05 : 0.6,
                  }}
                  className="mb-11 max-w-[32rem] text-[15px] leading-[1.82] tracking-[0.01em] text-grey-mid"
                >
                  Portfolio for Trayaksh — editorial imagery up front with approachable luxury typography, tactile
                  colour, and restrained motion accents. Booking-led storytelling for brands that need a steady baby
                  presence across digital, print, and in-store launches.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: heroDelayBase + (reducedMotion ? 0 : 0.45),
                    duration: reducedMotion ? 0.05 : 0.6,
                  }}
                  className="flex flex-wrap items-center gap-4 md:gap-5"
                >
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2.5 rounded-[4px] bg-blue-deep px-8 py-[15px] text-[12px] font-semibold tracking-[0.18em] text-white uppercase transition-all hover:bg-blue-mid hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(14,77,122,0.28)]"
                  >
                    View highlighted work
                    <ArrowRight className="size-[14px]" aria-hidden />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-[4px] border-[1.5px] border-grey-light px-8 py-[15px] text-[12px] font-medium tracking-[0.16em] uppercase transition-all hover:border-blue-border hover:bg-blue-light hover:text-blue-deep"
                  >
                    Plan a booking
                  </a>
                </motion.div>

                <dl className="mt-[3.35rem] grid gap-8 text-sm text-grey-mid sm:grid-cols-3 sm:gap-6">
                  <div className="border-l-[3px] border-blue-border pl-4">
                    <dt className="text-[11px] font-semibold tracking-[0.22em] text-blue-mid uppercase">Age bracket</dt>
                    <dd className="mt-2 font-serif text-[1.25rem] font-semibold text-blue-deep tracking-tight">Seven months</dd>
                  </div>
                  <div className="border-l-[3px] border-green-border pl-4">
                    <dt className="text-[11px] font-semibold tracking-[0.22em] text-green-mid uppercase">Base city</dt>
                    <dd className="mt-2 font-serif text-[1.25rem] font-semibold text-green-deep tracking-tight">
                      London, UK
                    </dd>
                  </div>
                  <div className="border-l-[3px] border-[#94d0dc] pl-4">
                    <dt className="text-[11px] font-semibold tracking-[0.22em] text-teal uppercase">Availability</dt>
                    <dd className="mt-2 font-serif text-[1.25rem] font-semibold tracking-tight text-teal">
                      Enquiries welcome
                    </dd>
                  </div>
                </dl>
              </div>

                <motion.figure
                initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: heroDelayBase + (reducedMotion ? 0 : 0.12),
                  duration: reducedMotion ? 0.05 : 0.65,
                }}
                className="mx-auto w-full max-w-[min(340px,calc(100vw-5rem))] shrink-0 justify-self-center md:mx-0 md:max-w-[380px] md:justify-self-end"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-grey-xlight shadow-[0_28px_70px_rgba(14,77,122,0.14)] ring-1 ring-grey-light/95 ring-offset-4 ring-offset-white">
                  <img
                    src="/images/eight-months.png"
                    alt="Trayaksh Singh — eight-month milestone portrait with styled cake and soft studio lighting"
                    className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-blue-deep/35 via-transparent to-transparent"
                    aria-hidden
                  />
                  <div
                    className="pointer-events-none absolute inset-0 grain-overlay opacity-[0.35] mix-blend-multiply"
                    aria-hidden
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/55 via-black/10 to-transparent px-6 pb-6 pt-16">
                    <p className="text-[10px] font-bold tracking-[0.24em] text-green-mid uppercase">Hero session</p>
                    <p className="mt-1 font-serif text-[15px] font-bold text-white">Eight-month milestone</p>
                  </div>
                </div>
                <figcaption className="sr-only">
                  Primary hero photograph of Trayaksh Singh from an eight-month milestone studio session.
                </figcaption>
              </motion.figure>
            </div>
          </section>

          {/* About */}
          <section id="about" aria-labelledby="about-heading" className="px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.p {...fadeUp} className="mb-[18px] flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-blue-mid uppercase">
                <span className="h-[2px] w-7 rounded-sm bg-blue-mid" aria-hidden />
                Narrative · About Trayaksh
              </motion.p>

              <motion.h2 {...fadeUp} id="about-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-[1.18]">
                A studio-grade presence
                <span className="mt-3 block font-cormorant text-[clamp(26px,2.9vw,40px)] font-light text-teal">
                  grounded in safeguarding and pacing
                </span>
              </motion.h2>

              <div className="mt-15 grid grid-cols-1 items-start gap-16 md:grid-cols-[1fr_340px]">
                <div className="space-y-5">
                  {[
                    'Trayaksh is represented with the same diligence as seasoned talent — sessions are scaffolded around wake windows, nutrition, and clear communication with creatives on set.',
                    'The focus is repeatable performance: repeatable micro-expressions, steady eye-line, and the ability to hand off gracefully between setups without losing stamina.',
                    'Whether the deliverable is a national retail drop, parenting editorial, or social-first carousel, Trayaksh’s team maps logistics, paperwork, and travel practicalities upfront.',
                  ].map((text) => (
                    <motion.p key={text} {...fadeUp} className="text-[15px] leading-[1.9] font-light text-grey-mid">
                      {text}
                    </motion.p>
                  ))}
                </div>

                <div className="space-y-5">
                  {aboutHighlights.map(({ Icon, title, text }) => (
                    <motion.article
                      key={title}
                      {...fadeUp}
                      className="rounded-xl border border-grey-light bg-off-white px-6 py-5 shadow-sm transition-colors hover:border-blue-border"
                    >
                      <Icon className="mb-4 size-[22px] text-blue-deep" aria-hidden strokeWidth={1.5} />
                      <h3 className="text-[16px] font-semibold">{title}</h3>
                      <p className="mt-3 text-[13px] leading-relaxed text-grey-mid">{text}</p>
                    </motion.article>
                  ))}
                </div>
              </div>

              <div className="mt-16 grid gap-6 md:grid-cols-4">
                {specialtyChips.map((chip) => (
                  <motion.div {...fadeUp} key={chip.title} className="rounded-lg border border-grey-light bg-white p-6 shadow-[0_10px_40px_rgba(15,74,117,0.07)] transition-transform hover:-translate-y-1">
                    <div className="text-[13px] font-semibold">{chip.title}</div>
                    <p className="mt-4 text-[12px] leading-relaxed text-grey-mid">{chip.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Skills */}
          <section id="skills" aria-labelledby="skills-heading" className="border-y border-grey-light bg-linear-to-b from-off-white via-white to-blue-light/35 px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.p {...fadeUp} className="mb-[18px] flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-green-mid uppercase">
                <span className="h-[2px] w-7 rounded-sm bg-green-mid" aria-hidden />
                Skills matrix
              </motion.p>

              <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
                <div>
                  <motion.h2 {...fadeUp} id="skills-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                    Disciplines & deliverables
                  </motion.h2>
                  <motion.p {...fadeUp} className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-grey-mid">
                    Each lane pairs creative ambition with logistical clarity — swaps for motion, tabletop, runway-style reveals, or still-life pairings remain flexible.
                  </motion.p>
                </div>

                <motion.div {...fadeUp} className="rounded-full border border-green-border px-5 py-2 text-[11px] font-semibold tracking-[0.2em] text-green-deep uppercase">
                  Motion-friendly · Gemini-ready stack
                </motion.div>
              </div>

              <ul className="mt-16 grid gap-5 md:grid-cols-2">
                {skills.map((skill) => (
                  <motion.li
                    {...fadeUp}
                    key={skill.name}
                    className={`rounded-xl border px-8 py-6 ${
                      skill.tint === 'blue'
                        ? 'border-blue-border bg-blue-light/55'
                        : skill.tint === 'green'
                          ? 'border-green-border bg-green-light/65'
                          : 'border-[#94d0dc] bg-teal-light/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-6">
                      <span className="text-[17px] font-semibold">{skill.name}</span>
                      <span className="text-[12px] font-bold tracking-[0.32em] text-grey-mid uppercase">{skill.percent}</span>
                    </div>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-14 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-center">
                {['GEMINI-ready narrative hooks', 'Vite 6 React 19 build', 'Express enquiry capture'].map((item) => (
                  <motion.span
                    {...fadeUp}
                    key={item}
                    className="rounded-lg border border-blue-border bg-white px-6 py-4 text-[13px] font-medium text-grey-mid"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" aria-labelledby="projects-heading" className="grain-overlay bg-[#fdfefe] px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto mb-14 flex max-w-[1240px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <motion.p {...fadeUp} className="mb-[18px] flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-blue-mid uppercase">
                  <span className="h-[2px] w-7 rounded-sm bg-blue-mid" aria-hidden />
                  Featured projects
                </motion.p>
                <motion.h2 {...fadeUp} id="projects-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                  Session highlights
                </motion.h2>
              </div>

              <motion.p {...fadeUp} className="max-w-[360px] text-[13px] leading-[1.75] text-grey-mid md:text-right md:font-light">
                Recent frames across apparel, lifestyle, and location-led editorial — guardian-supervised throughout.
              </motion.p>
            </div>

            <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projectCards.map((card, i) => (
                <motion.article
                  key={card.title}
                  initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.7, delay: reducedMotion ? 0 : i * 0.08 }}
                  className="group relative flex aspect-[5/7] flex-col justify-end overflow-hidden rounded-2xl border border-grey-light transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                  tabIndex={0}
                  role="group"
                  aria-label={`${card.cat}: ${card.title}`}
                >
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/[0.94] via-black/52 to-transparent p-8 pb-11">
                    <p className="text-[11px] font-bold tracking-[0.24em] text-green-mid uppercase">{card.cat}</p>
                    <h3 className="mt-2 font-serif text-[19px] font-bold text-white">{card.title}</h3>
                    <p className="mt-3 text-[13px] text-white/80">{card.blurb}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* Gallery */}
          <section id="gallery" aria-labelledby="gallery-heading" className="border-t border-grey-light bg-white px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.p {...fadeUp} className="mb-[18px] flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-teal uppercase">
                <span className="h-[2px] w-7 rounded-sm bg-teal" aria-hidden />
                Full gallery
              </motion.p>
              <motion.h2 {...fadeUp} id="gallery-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                Every frame, one portfolio
              </motion.h2>
              <motion.p {...fadeUp} className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-grey-mid">
                A complete look at recent sessions — from studio milestones and apparel styling to candid family moments and coastal location work.
              </motion.p>

              <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                {galleryGrid.map((photo, i) => (
                  <motion.figure
                    key={photo.src}
                    {...fadeUp}
                    transition={{ duration: reducedMotion ? 0.01 : 0.7, delay: reducedMotion ? 0 : i * 0.05 }}
                    className={`group overflow-hidden rounded-xl border border-grey-light bg-grey-xlight shadow-sm transition-all hover:-translate-y-1 hover:shadow-md ${
                      i === 0 ? 'col-span-2 row-span-2 md:col-span-2 md:row-span-2' : ''
                    }`}
                  >
                    <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[4/5]' : 'aspect-[4/5]'}`}>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 via-black/20 to-transparent px-3 pb-3 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                        <figcaption>
                          <p className="text-[9px] font-bold tracking-[0.2em] text-green-mid uppercase">{photo.cat}</p>
                          <p className="mt-1 text-[12px] font-semibold text-white">{photo.title}</p>
                        </figcaption>
                      </div>
                    </div>
                  </motion.figure>
                ))}
              </div>
            </div>
          </section>

          {/* Profile */}
          <section id="profile" aria-labelledby="profile-heading" className="bg-white px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.p {...fadeUp} className="mb-[18px] flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-blue-mid uppercase">
                <span className="h-[2px] w-7 rounded-sm bg-blue-mid" aria-hidden />
                Model dossier
              </motion.p>
              <motion.h2 {...fadeUp} id="profile-heading" className="font-serif text-[clamp(28px,3.5vw,46px)] font-bold leading-tight">
                Vitals · logistics · coverage
              </motion.h2>

              <div className="mt-15 grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,560px)_1fr]">
                <motion.div
                  initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.7 }}
                  className="overflow-hidden rounded-xl border border-grey-light"
                >
                  {[
                    { k: 'Full Name', v: 'Trayaksh Singh' },
                    { k: 'Date of Birth', v: '24 / 09 / 2025' },
                    { k: 'Age', v: '7 Months (reference snapshot)' },
                    { k: 'Height', v: '25.7 cm' },
                    { k: 'Weight', v: '7.7 kg' },
                    { k: 'Eye Colour', v: 'Brown', dot: 'blue' as const },
                    { k: 'Hair', v: 'Brown / Black', dot: 'green' as const },
                    { k: 'Clothing Size', v: '6–9 Months' },
                    { k: 'Shoe Size', v: 'UK 1–2' },
                    { k: 'Location', v: 'London, UK' },
                    { k: 'Travel', v: 'United Kingdom · select EU corridors' },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="grid grid-cols-[44%_56%] border-b border-grey-light last:border-b-0 hover:bg-blue-light transition-colors"
                    >
                      <div className="flex items-center border-r border-grey-light bg-grey-xlight p-[18px_24px] text-[11px] font-bold tracking-[0.16em] text-grey-mid uppercase">
                        {row.k}
                      </div>
                      <div className="flex items-center p-[18px_24px] text-[15px] font-medium text-black">
                        {row.dot === 'blue' && <span className="mr-2 size-2.5 rounded-full bg-blue-mid" aria-hidden />}
                        {row.dot === 'green' && <span className="mr-2 size-2.5 rounded-full bg-green-mid" aria-hidden />}
                        {row.v}
                      </div>
                    </div>
                  ))}
                </motion.div>

                <motion.ul
                  initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.7 }}
                  className="flex flex-col gap-5"
                  aria-label="Focus areas"
                >
                  {[
                    {
                      title: 'Premium baby apparel drops',
                      desc: 'Editorial pacing for hero SKUs plus supporting detail shots.',
                      tone: 'blue' as const,
                    },
                    {
                      title: 'Digital-first campaigns',
                      desc: 'Reels-ready blocking, tonal lighting notes, guardian-approved scripts.',
                      tone: 'green' as const,
                    },
                    {
                      title: 'Print & prestige magazines',
                      desc: 'Long-form narratives with heirloom styling direction.',
                      tone: 'teal' as const,
                    },
                    {
                      title: 'Product demos & gifting',
                      desc: 'Comfort-led demonstration beats for feeding, skincare, nursery tech.',
                      tone: 'blue' as const,
                    },
                  ].map((spec) => (
                    <li
                      key={spec.title}
                      className={`rounded-xl border border-transparent px-8 py-6 transition-all hover:-translate-y-0.5 ${
                        spec.tone === 'blue'
                          ? 'bg-blue-box border-blue-border'
                          : spec.tone === 'green'
                            ? 'bg-green-box border-green-border'
                            : 'border-[#94d0dc] bg-teal-light'
                      }`}
                    >
                      <span className="text-[13px] font-semibold">{spec.title}</span>
                      <p className="mt-4 text-[12px] leading-relaxed font-light text-grey-mid">{spec.desc}</p>
                    </li>
                  ))}
                </motion.ul>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" aria-labelledby="contact-heading" className="border-t border-grey-light bg-grey-xlight/40 px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-20 md:grid-cols-[1fr_1.15fr]">
              <div className="space-y-10">
                <div>
                  <motion.p {...fadeUp} className="mb-[18px] flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-blue-mid uppercase">
                    <span className="h-[2px] w-7 rounded-sm bg-blue-mid" aria-hidden />
                    Contact orchestration
                  </motion.p>
                  <motion.h2 {...fadeUp} id="contact-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                    Let’s blueprint the next&nbsp;shoot
                  </motion.h2>
                  <motion.p {...fadeUp} className="mt-6 max-w-[540px] text-[16px] leading-[1.8] font-light text-grey-mid">
                    Share creative references, timelines, talent releases, or travel notes — Trayaksh’s team responds thoughtfully within one business day.
                  </motion.p>
                </div>

                <ul className="flex flex-col gap-4">
                  {[
                    { label: 'Email', val: 'trayakshsinghjadav@gmail.com', href: 'mailto:trayakshsinghjadav@gmail.com', Icon: Mail, tone: 'blue' as const },
                    { label: 'Phone', val: '+44 7553 886 303', href: 'tel:+447553886303', Icon: Phone, tone: 'green' as const },
                  ].map((item) => (
                    <motion.li key={item.label} {...fadeUp}>
                      <a
                        href={item.href}
                        className={`group flex items-center gap-4 rounded-xl border px-6 py-5 transition-all hover:translate-x-1 hover:shadow-md ${
                          item.tone === 'blue'
                            ? 'border-blue-border bg-blue-box hover:border-blue-mid'
                            : 'border-green-border bg-green-box hover:border-green-mid'
                        }`}
                      >
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-2 ring-transparent group-hover:ring-blue-border">
                          <item.Icon aria-hidden strokeWidth={1.5} className="size-5 text-blue-deep" />
                        </span>
                        <div className="min-w-0">
                          <span className="text-[11px] font-bold tracking-[0.18em] text-grey-mid uppercase">{item.label}</span>
                          <div className="truncate text-[16px] font-semibold">{item.val}</div>
                        </div>
                      </a>
                    </motion.li>
                  ))}

                  <motion.li {...fadeUp}>
                    <div className="flex items-center gap-4 rounded-xl border border-grey-light bg-white px-6 py-5">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-grey-xlight">
                        <MapPin aria-hidden strokeWidth={1.5} className="size-5 text-teal" />
                      </span>
                      <div>
                        <span className="text-[11px] font-bold tracking-[0.18em] text-grey-mid uppercase">Studio city</span>
                        <div className="text-[16px] font-semibold text-black">London, United Kingdom</div>
                      </div>
                    </div>
                  </motion.li>
                </ul>

                <motion.div {...fadeUp} className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://www.instagram.com/trayakshtrio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-[11px] font-semibold tracking-wide text-white"
                  >
                    <Instagram aria-hidden size={14} /> Instagram hub
                  </a>
                  <a
                    href="https://youtube.com/@trayakshtrio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-grey-light bg-white px-4 py-2 text-[11px] font-semibold tracking-wide text-black"
                  >
                    <Youtube aria-hidden size={14} /> YouTube recap
                  </a>
                  <a
                    href="https://github.com/gnaneshwer23/trayakshsingh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-blue-border px-4 py-2 text-[11px] font-semibold tracking-wide text-blue-deep"
                  >
                    <Github aria-hidden size={14} /> Source on GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-green-border px-4 py-2 text-[11px] font-semibold tracking-wide text-green-deep"
                  >
                    <Linkedin aria-hidden size={14} /> LinkedIn placeholder
                  </a>
                </motion.div>

                <motion.div
                  {...fadeUp}
                  className="inline-flex items-center gap-2 rounded-full border border-green-border bg-green-light px-4 py-2 text-[11px] font-semibold text-green-deep"
                >
                  <span className="status-dot-live size-2 rounded-full bg-green-mid" aria-hidden />
                  Currently onboarding new briefs · winter & spring arcs
                </motion.div>
              </div>

              <motion.section
                initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reducedMotion ? 0.01 : 0.7 }}
                aria-labelledby="enquiry-form-title"
                className="rounded-2xl border border-grey-light bg-white p-10 shadow-lg"
              >
                <p id="enquiry-form-title" className="font-serif text-[22px] font-bold text-black">
                  Secure enquiry inbox
                </p>
                <p className="mt-4 text-[13px] font-light text-grey-mid">POSTs to `/api/enquiry`, wired through `server.ts` without touching Gemini provisioning.</p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold tracking-[0.18em] text-grey-mid uppercase" htmlFor="enquiry-name">
                        Your name
                      </label>
                      <input id="enquiry-name" type="text" required name="name" className="rounded-[4px] border-[1.5px] border-grey-light bg-grey-xlight p-[12px_16px] text-sm transition-colors focus:border-blue-mid focus:bg-white focus:ring-[3px] focus:ring-blue-mid/10" placeholder="Your full name" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold tracking-[0.18em] text-grey-mid uppercase" htmlFor="enquiry-company">
                        Organisation
                      </label>
                      <input id="enquiry-company" type="text" name="company" className="rounded-[4px] border-[1.5px] border-grey-light bg-grey-xlight p-[12px_16px] text-sm transition-colors focus:border-blue-mid focus:bg-white focus:ring-[3px] focus:ring-blue-mid/10" placeholder="Brand, agency, or studio" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold tracking-[0.18em] text-grey-mid uppercase" htmlFor="enquiry-email">
                      Email address
                    </label>
                    <input id="enquiry-email" type="email" required name="email" autoComplete="email" className="rounded-[4px] border-[1.5px] border-grey-light bg-grey-xlight p-[12px_16px] text-sm transition-colors focus:border-blue-mid focus:bg-white focus:ring-[3px] focus:ring-blue-mid/10" placeholder="producer@studio.com" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold tracking-[0.18em] text-grey-mid uppercase" htmlFor="enquiry-project">
                      Project archetype
                    </label>
                    <select id="enquiry-project" name="projectType" className="cursor-pointer rounded-[4px] border-[1.5px] border-grey-light bg-grey-xlight p-[12px_16px] text-sm appearance-none transition-colors focus:border-blue-mid focus:bg-white focus:ring-[3px] focus:ring-blue-mid/10" defaultValue="">
                      <option value="" disabled>Select a lane…</option>
                      {['Baby apparel / luxury fashion', 'Commercial / digital rollout', 'Editorial prestige', 'Product hero + macro', 'Social-first motion capsule', 'Other / bespoke'].map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold tracking-[0.18em] text-grey-mid uppercase" htmlFor="enquiry-date">
                      Tentative capture date
                    </label>
                    <input id="enquiry-date" type="date" name="shootDate" className="rounded-[4px] border-[1.5px] border-grey-light bg-grey-xlight p-[12px_16px] text-sm transition-colors focus:border-blue-mid focus:bg-white focus:ring-[3px] focus:ring-blue-mid/10" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold tracking-[0.18em] text-grey-mid uppercase" htmlFor="enquiry-message">
                      Creative recap
                    </label>
                    <textarea id="enquiry-message" name="message" rows={4} minLength={20} required className="min-h-[120px] resize-y rounded-[4px] border-[1.5px] border-grey-light bg-grey-xlight p-[12px_16px] text-sm transition-colors focus:border-blue-mid focus:bg-white focus:ring-[3px] focus:ring-blue-mid/10" placeholder="Brief us on tonal direction, wardrobe, deliverables…" />
                  </div>

                  <button type="submit" disabled={formStatus === 'success'} className={`flex w-full items-center justify-center gap-2 rounded-[6px] py-[14px] text-[12px] font-bold tracking-[0.2em] text-white uppercase transition-all ${formStatus === 'success' ? 'bg-green-mid' : 'bg-blue-deep hover:bg-blue-mid hover:-translate-y-px hover:shadow-[0_10px_28px_rgba(14,77,122,0.28)]'}`}>
                    {formStatus === 'success' ? (
                      <>
                        <CheckCircle2 className="size-4" aria-hidden />
                        Routed successfully
                      </>
                    ) : (
                      <>
                        Dispatch enquiry
                        <ArrowRight className="size-4" aria-hidden />
                      </>
                    )}
                  </button>
                </form>
              </motion.section>
            </div>
          </section>
        </main>

        <footer className="bg-black px-8 py-14 text-center md:px-[80px]" role="contentinfo">
          <p className="font-serif text-[18px] font-bold text-white">Trayaksh Singh</p>

          <div className="mt-10 flex justify-center gap-10 text-white">
            <a href="https://www.instagram.com/trayakshtrio" target="_blank" rel="noopener noreferrer" className="text-white transition-colors hover:text-white/90 hover:outline-none focus-visible:ring-4 focus-visible:ring-white/30" aria-label="Instagram · Trayaksht trio">
              <Instagram className="size-7" aria-hidden strokeWidth={1.5} />
            </a>
            <a href="https://youtube.com/@trayakshtrio" target="_blank" rel="noopener noreferrer" className="text-white transition-colors hover:text-white/90 hover:outline-none focus-visible:ring-4 focus-visible:ring-white/30" aria-label="YouTube channel">
              <Youtube className="size-7" aria-hidden strokeWidth={1.5} />
            </a>
            <a href="mailto:trayakshsinghjadav@gmail.com" className="text-white transition-colors hover:text-white/90 hover:outline-none focus-visible:ring-4 focus-visible:ring-white/30" aria-label="Email Trayaksh’s team">
              <Mail className="size-7" aria-hidden strokeWidth={1.5} />
            </a>
            <a href="https://github.com/gnaneshwer23/trayakshsingh" target="_blank" rel="noopener noreferrer" aria-label="Portfolio source on GitHub" className="text-white/80 transition-colors hover:text-white hover:outline-none focus-visible:ring-4 focus-visible:ring-white/30">
              <Github className="size-7" aria-hidden strokeWidth={1.5} />
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" title="LinkedIn URL placeholder — update in source" aria-label="LinkedIn placeholder profile" className="text-white/80 transition-colors hover:text-white hover:outline-none focus-visible:ring-4 focus-visible:ring-white/30">
              <Linkedin className="size-7" aria-hidden strokeWidth={1.5} />
            </a>
          </div>

          <p className="mt-12 text-[11px] tracking-[0.16em] text-white/55 uppercase">&copy; 2026 Trayaksh Singh · London production desk</p>
        </footer>
      </div>
    </>
  );
}
