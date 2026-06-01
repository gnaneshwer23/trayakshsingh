import React, { useMemo, useState, useEffect, useCallback } from 'react';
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
  Sparkles,
  HeartHandshake,
  Clapperboard,
  Menu,
  X,
  Camera,
  Shield,
  Clock,
  ChevronLeft,
  ChevronRight,
  Shirt,
  Sun,
  BookOpen,
} from 'lucide-react';

type PhotoCategory = 'Apparel' | 'Lifestyle' | 'Editorial' | 'Outdoor' | 'Milestone';

type PortfolioPhoto = {
  src: string;
  alt: string;
  cat: PhotoCategory;
  title: string;
  blurb: string;
  span?: 'wide' | 'tall';
};

const HERO_PHOTO = {
  src: '/images/eight-months.png',
  alt: 'Trayaksh Singh — eight-month milestone portrait with styled cake and soft studio lighting',
  title: 'Eight-month milestone',
  cat: 'Milestone' as const,
};

const PORTFOLIO_PHOTOS: PortfolioPhoto[] = [
  {
    src: '/images/hastings-editorial.png',
    alt: 'Trayaksh laughing outdoors in a GAP hoodie at Hastings Contemporary',
    cat: 'Editorial',
    title: 'Hastings coastal editorial',
    blurb: 'Location-led storytelling with wind movement and authentic joy.',
    span: 'wide',
  },
  {
    src: '/images/tummy-time.png',
    alt: 'Trayaksh smiling during tummy time on a patterned blanket',
    cat: 'Lifestyle',
    title: 'Morning tummy time',
    blurb: 'Bright, candid expression work for parenting and nursery brands.',
  },
  {
    src: '/images/tommy-hilfiger.png',
    alt: 'Trayaksh seated on a sofa wearing a navy Tommy Hilfiger sweatshirt',
    cat: 'Apparel',
    title: 'Tommy Hilfiger loungewear',
    blurb: 'Relaxed seated pose with clear logo visibility and window light.',
    span: 'tall',
  },
  {
    src: '/images/coastal-lifestyle.png',
    alt: 'Trayaksh held at a coastal viewpoint overlooking the sea',
    cat: 'Outdoor',
    title: 'Coastal family lifestyle',
    blurb: 'Seaside backdrop with guardian-led framing for travel briefs.',
  },
  {
    src: '/images/outdoor-puffer.png',
    alt: 'Trayaksh held outdoors in a blue Adidas puffer jacket on a sunny day',
    cat: 'Apparel',
    title: 'Cold-weather outerwear',
    blurb: 'Daylight outerwear styling with strong brand colour blocking.',
  },
  {
    src: '/images/family-celebration.png',
    alt: 'Trayaksh with family gathered around a celebration cake indoors',
    cat: 'Lifestyle',
    title: 'Family celebration',
    blurb: 'Warm indoor group moment suited to gifting and seasonal campaigns.',
    span: 'wide',
  },
  {
    src: '/images/home-lifestyle.png',
    alt: 'Trayaksh at home in a patterned sleeveless top with a guardian',
    cat: 'Lifestyle',
    title: 'At-home candid',
    blurb: 'Domestic setting with soft window light and natural interaction.',
  },
  {
    src: '/images/birthday-candid.png',
    alt: 'Trayaksh reaching toward a birthday cake with a number seven candle',
    cat: 'Milestone',
    title: 'Birthday milestone candid',
    blurb: 'In-motion celebration energy with product-forward cake styling.',
  },
];

const FILTER_TABS = ['All', 'Apparel', 'Lifestyle', 'Editorial', 'Outdoor', 'Milestone'] as const;
type FilterTab = (typeof FILTER_TABS)[number];

function SectionLabel({ children, tone = 'blue' }: { children: React.ReactNode; tone?: 'blue' | 'green' | 'teal' }) {
  const bar =
    tone === 'green' ? 'bg-green-mid' : tone === 'teal' ? 'bg-teal' : 'bg-blue-mid';
  const text =
    tone === 'green' ? 'text-green-mid' : tone === 'teal' ? 'text-teal' : 'text-blue-mid';
  return (
    <p className={`mb-[18px] flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase ${text}`}>
      <span className={`h-[2px] w-7 rounded-sm ${bar}`} aria-hidden />
      {children}
    </p>
  );
}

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
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(
    () =>
      activeFilter === 'All'
        ? PORTFOLIO_PHOTOS
        : PORTFOLIO_PHOTOS.filter((p) => p.cat === activeFilter),
    [activeFilter],
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  useEffect(() => {
    const delay = reducedMotion ? 400 : 1800;
    const timer = setTimeout(() => setLoading(false), delay);
    const handleScroll = () => setNavShrunken(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileNavOpen(false);
        closeLightbox();
      }
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((i) => (i === null ? null : (i + 1) % filteredPhotos.length));
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((i) =>
            i === null ? null : (i - 1 + filteredPhotos.length) % filteredPhotos.length,
          );
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    if (mobileNavOpen || lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileNavOpen, lightboxIndex, filteredPhotos.length, closeLightbox]);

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
    { label: 'Work', href: '#work' },
    { label: 'Profile', href: '#profile' },
    { label: 'Contact', href: '#contact' },
  ] as const;

  const stats = [
    { label: 'Age', value: '8 months' },
    { label: 'Base', value: 'London, UK' },
    { label: 'Sessions', value: 'Guardian-led' },
    { label: 'Status', value: 'Booking open' },
  ];

  const bookingSteps = [
    { step: '01', title: 'Share your brief', detail: 'References, wardrobe, deliverables, and timeline.' },
    { step: '02', title: 'Align on logistics', detail: 'Wake windows, location, releases, and travel.' },
    { step: '03', title: 'Capture on set', detail: 'Paced sessions with breaks and safeguarding first.' },
    { step: '04', title: 'Hand off assets', detail: 'Selects routed to your team within agreed windows.' },
  ];

  const disciplines = [
    { name: 'Editorial & magazine', level: 'Primary', tint: 'blue' as const, Icon: BookOpen },
    { name: 'Baby apparel & fashion', level: 'Focus', tint: 'green' as const, Icon: Shirt },
    { name: 'Commercial & digital', level: 'Ready', tint: 'teal' as const, Icon: Camera },
    { name: 'Lifestyle & location', level: 'Open', tint: 'blue' as const, Icon: Sun },
  ];

  const aboutHighlights = [
    {
      Icon: Sparkles,
      title: 'Campaign presence',
      text: 'Composed for hero frames and repeatable micro-expressions across setups.',
    },
    {
      Icon: HeartHandshake,
      title: 'Guardian partnering',
      text: 'Every brief runs through carers with transparent scheduling and consent.',
    },
    {
      Icon: Clapperboard,
      title: 'Production-ready',
      text: 'Comfortable pacing for commercial sets, editorial days, and social capsules.',
    },
  ];

  const specialtyChips = [
    { title: 'On-camera calm', detail: 'Settle-in time planned around wake windows and nutrition.' },
    { title: 'Expressive presence', detail: 'Natural engagement that reads on digital and print.' },
    { title: 'Brand-safe sessions', detail: 'Safeguarding, breaks, and guardian oversight throughout.' },
    { title: 'UK & nearby travel', detail: 'Metropolitan London work and sensible travel days.' },
  ];

  const lightboxPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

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
                transition={{ duration: reducedMotion ? 0.05 : 1.6, ease: 'easeInOut' }}
                className="h-full bg-linear-to-r from-blue-mid to-green-mid"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={`Viewing ${lightboxPhoto.title}`}
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close image viewer"
            >
              <X className="size-5" aria-hidden />
            </button>
            {filteredPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((i) => (i === null ? null : (i - 1 + filteredPhotos.length) % filteredPhotos.length));
                  }}
                  className="absolute left-3 z-10 hidden size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:inline-flex"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((i) => (i === null ? null : (i + 1) % filteredPhotos.length));
                  }}
                  className="absolute right-3 z-10 hidden size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:inline-flex"
                  aria-label="Next image"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </>
            )}
            <motion.figure
              initial={{ scale: reducedMotion ? 1 : 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: reducedMotion ? 1 : 0.96, opacity: 0 }}
              className="relative max-h-[85vh] max-w-[min(920px,100%)] overflow-hidden rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className="max-h-[75vh] w-full object-contain bg-black"
              />
              <figcaption className="border-t border-white/10 bg-black/80 px-6 py-4">
                <p className="text-[10px] font-bold tracking-[0.22em] text-green-mid uppercase">{lightboxPhoto.cat}</p>
                <p className="mt-1 font-serif text-lg font-bold text-white">{lightboxPhoto.title}</p>
                <p className="mt-2 text-sm text-white/70">{lightboxPhoto.blurb}</p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`min-h-screen bg-white transition-opacity duration-700 ${loading ? 'opacity-0' : 'opacity-100'}`}>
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
            <a href="#home" className="flex items-center gap-2.5 font-serif text-[18px] font-bold outline-none hover:text-blue-deep">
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
                className="touch-manipulation rounded-[4px] bg-blue-deep px-4 py-3 text-[11px] font-medium tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid hover:-translate-y-px md:hidden min-h-11 min-w-11 inline-flex items-center justify-center"
                aria-label="Book a shoot"
              >
                Book
              </a>
              <a
                href="#contact"
                className="hidden rounded-[4px] bg-blue-deep px-[26px] py-2.5 text-[12px] font-medium tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid hover:-translate-y-px md:inline-flex touch-manipulation items-center justify-center min-h-11"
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
              <button type="button" tabIndex={-1} aria-hidden className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" onClick={() => setMobileNavOpen(false)} />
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
          <section id="home" aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-grey-light pt-[68px]">
            <div className="pointer-events-none absolute inset-0 grain-overlay opacity-70" aria-hidden />
            <div className="pointer-events-none absolute top-24 right-[8%] h-72 w-72 rounded-full bg-linear-to-br from-blue-light/65 to-transparent blur-3xl md:right-[38%]" aria-hidden />
            <div className="pointer-events-none absolute bottom-20 left-[6%] h-56 w-56 rounded-full bg-linear-to-br from-green-light/60 to-transparent blur-3xl" aria-hidden />

            <div className="relative z-[1] mx-auto grid min-h-[min(100vh,920px)] max-w-[1320px] grid-cols-1 items-center gap-12 px-8 py-[4.25rem] md:min-h-[calc(100dvh-68px)] md:grid-cols-[minmax(0,1fr)_minmax(300px,420px)] md:gap-x-16 md:px-[80px] md:py-[4.75rem]">
              <div className="flex min-w-0 flex-col justify-center md:max-w-[640px]">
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
                  transition={{ delay: heroDelayBase + (reducedMotion ? 0 : 0.15), duration: reducedMotion ? 0.05 : 0.6 }}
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
                  transition={{ delay: heroDelayBase + (reducedMotion ? 0 : 0.3), duration: reducedMotion ? 0.05 : 0.6 }}
                  className="mb-11 max-w-[32rem] text-[15px] leading-[1.82] tracking-[0.01em] text-grey-mid"
                >
                  A London-based baby model available for apparel, lifestyle, and editorial campaigns.
                  Guardian-supervised sessions built around comfort, consent, and repeatable on-camera presence.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: heroDelayBase + (reducedMotion ? 0 : 0.45), duration: reducedMotion ? 0.05 : 0.6 }}
                  className="flex flex-wrap items-center gap-4 md:gap-5"
                >
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2.5 rounded-[4px] bg-blue-deep px-8 py-[15px] text-[12px] font-semibold tracking-[0.18em] text-white uppercase transition-all hover:bg-blue-mid hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(14,77,122,0.28)]"
                  >
                    View portfolio
                    <ArrowRight className="size-[14px]" aria-hidden />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-[4px] border-[1.5px] border-grey-light px-8 py-[15px] text-[12px] font-medium tracking-[0.16em] uppercase transition-all hover:border-blue-border hover:bg-blue-light hover:text-blue-deep"
                  >
                    Plan a booking
                  </a>
                </motion.div>
              </div>

              <motion.figure
                initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: heroDelayBase + (reducedMotion ? 0 : 0.12), duration: reducedMotion ? 0.05 : 0.65 }}
                className="mx-auto w-full max-w-[min(380px,calc(100vw-4rem))] shrink-0 justify-self-center md:mx-0 md:justify-self-end"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-grey-xlight shadow-[0_28px_70px_rgba(14,77,122,0.14)] ring-1 ring-grey-light/95 ring-offset-4 ring-offset-white">
                  <img
                    src={HERO_PHOTO.src}
                    alt={HERO_PHOTO.alt}
                    className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-blue-deep/40 via-transparent to-transparent" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 via-black/15 to-transparent px-6 pb-6 pt-20">
                    <p className="text-[10px] font-bold tracking-[0.24em] text-green-mid uppercase">{HERO_PHOTO.cat}</p>
                    <p className="mt-1 font-serif text-[16px] font-bold text-white">{HERO_PHOTO.title}</p>
                  </div>
                </div>
                <figcaption className="sr-only">{HERO_PHOTO.alt}</figcaption>
              </motion.figure>
            </div>

            {/* Stats strip */}
            <div className="relative z-[1] border-t border-grey-light/80 bg-off-white/90">
              <dl className="mx-auto grid max-w-[1320px] grid-cols-2 divide-x divide-grey-light md:grid-cols-4">
                {stats.map(({ label, value }) => (
                  <div key={label} className="px-6 py-6 text-center md:px-10 md:py-7">
                    <dt className="text-[10px] font-bold tracking-[0.22em] text-blue-mid uppercase">{label}</dt>
                    <dd className="mt-2 font-serif text-[clamp(1.1rem,2vw,1.35rem)] font-semibold text-blue-deep">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* About */}
          <section id="about" aria-labelledby="about-heading" className="px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.div {...fadeUp}>
                <SectionLabel>About Trayaksh</SectionLabel>
              </motion.div>
              <motion.h2 {...fadeUp} id="about-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-[1.18]">
                Represented with care
                <span className="mt-3 block font-cormorant text-[clamp(26px,2.9vw,40px)] font-light text-teal">
                  from brief to final select
                </span>
              </motion.h2>

              <div className="mt-15 grid grid-cols-1 items-start gap-16 lg:grid-cols-[1fr_360px]">
                <div className="space-y-5">
                  {[
                    'Trayaksh brings a calm, expressive presence suited to premium baby apparel, parenting editorials, and digital-first campaigns — with every session planned around wake windows and guardian consent.',
                    'The focus is repeatable performance: steady eye-line, natural micro-expressions, and graceful transitions between setups without losing stamina on longer production days.',
                    'Whether the deliverable is a national retail drop or a social carousel, the team handles logistics, paperwork, and travel practicalities before anyone steps on set.',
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

              <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {specialtyChips.map((chip) => (
                  <motion.div
                    {...fadeUp}
                    key={chip.title}
                    className="rounded-lg border border-grey-light bg-white p-6 shadow-[0_10px_40px_rgba(15,74,117,0.07)] transition-transform hover:-translate-y-1"
                  >
                    <div className="text-[13px] font-semibold">{chip.title}</div>
                    <p className="mt-4 text-[12px] leading-relaxed text-grey-mid">{chip.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Work — single portfolio, no duplicates */}
          <section id="work" aria-labelledby="work-heading" className="grain-overlay border-y border-grey-light bg-[#fdfefe] px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <motion.div {...fadeUp}>
                    <SectionLabel tone="teal">Portfolio</SectionLabel>
                  </motion.div>
                  <motion.h2 {...fadeUp} id="work-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                    Selected work
                  </motion.h2>
                  <motion.p {...fadeUp} className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-grey-mid">
                    Eight recent frames across apparel, lifestyle, and location-led editorial. Tap any image to view full size.
                  </motion.p>
                </div>
                <motion.div {...fadeUp} className="flex flex-wrap gap-2" role="tablist" aria-label="Filter portfolio by category">
                  {FILTER_TABS.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={activeFilter === tab}
                      onClick={() => {
                        setActiveFilter(tab);
                        setLightboxIndex(null);
                      }}
                      className={`rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-all ${
                        activeFilter === tab
                          ? 'bg-blue-deep text-white shadow-md'
                          : 'border border-grey-light bg-white text-grey-mid hover:border-blue-border hover:text-blue-deep'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </motion.div>
              </div>

              <motion.div
                layout
                className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
              >
                <AnimatePresence mode="popLayout">
                  {filteredPhotos.map((photo, i) => (
                    <motion.button
                      key={photo.src}
                      type="button"
                      layout
                      initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
                      transition={{ duration: reducedMotion ? 0.01 : 0.35 }}
                      onClick={() => setLightboxIndex(i)}
                      className={`group relative overflow-hidden rounded-xl border border-grey-light bg-grey-xlight text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-blue-mid/25 ${
                        photo.span === 'wide' ? 'col-span-2' : photo.span === 'tall' ? 'row-span-2' : ''
                      }`}
                      aria-label={`View ${photo.title}`}
                    >
                      <div className={`relative w-full overflow-hidden ${photo.span === 'tall' ? 'aspect-[3/5]' : 'aspect-[4/5]'}`}>
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/30 to-transparent px-4 pb-4 pt-12">
                          <p className="text-[9px] font-bold tracking-[0.2em] text-green-mid uppercase">{photo.cat}</p>
                          <p className="mt-1 text-[13px] font-semibold text-white">{photo.title}</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredPhotos.length === 0 && (
                <p className="mt-12 text-center text-sm text-grey-mid">No images in this category yet.</p>
              )}
            </div>
          </section>

          {/* Disciplines */}
          <section id="disciplines" aria-labelledby="disciplines-heading" className="bg-linear-to-b from-off-white via-white to-blue-light/35 px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.div {...fadeUp}>
                <SectionLabel tone="green">Disciplines</SectionLabel>
              </motion.div>
              <motion.h2 {...fadeUp} id="disciplines-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                What we shoot
              </motion.h2>
              <motion.p {...fadeUp} className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-grey-mid">
                Flexible across motion, tabletop, and location — with logistics mapped before the first frame.
              </motion.p>

              <ul className="mt-14 grid gap-5 sm:grid-cols-2">
                {disciplines.map(({ name, level, tint, Icon }) => (
                  <motion.li
                    {...fadeUp}
                    key={name}
                    className={`flex items-center gap-5 rounded-xl border px-7 py-6 ${
                      tint === 'blue'
                        ? 'border-blue-border bg-blue-light/55'
                        : tint === 'green'
                          ? 'border-green-border bg-green-light/65'
                          : 'border-[#94d0dc] bg-teal-light/70'
                    }`}
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                      <Icon className="size-5 text-blue-deep" aria-hidden strokeWidth={1.5} />
                    </span>
                    <div className="flex flex-1 items-center justify-between gap-4">
                      <span className="text-[16px] font-semibold">{name}</span>
                      <span className="text-[11px] font-bold tracking-[0.28em] text-grey-mid uppercase">{level}</span>
                    </div>
                  </motion.li>
                ))}
              </ul>

              {/* Booking process */}
              <div className="mt-20">
                <motion.div {...fadeUp}>
                  <SectionLabel>How booking works</SectionLabel>
                </motion.div>
                <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {bookingSteps.map(({ step, title, detail }) => (
                    <motion.li
                      {...fadeUp}
                      key={step}
                      className="rounded-xl border border-grey-light bg-white p-6 shadow-sm"
                    >
                      <span className="font-serif text-2xl font-bold text-blue-border">{step}</span>
                      <h3 className="mt-4 text-[15px] font-semibold">{title}</h3>
                      <p className="mt-3 text-[12px] leading-relaxed text-grey-mid">{detail}</p>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* Profile */}
          <section id="profile" aria-labelledby="profile-heading" className="bg-white px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.div {...fadeUp}>
                <SectionLabel>Model dossier</SectionLabel>
              </motion.div>
              <motion.h2 {...fadeUp} id="profile-heading" className="font-serif text-[clamp(28px,3.5vw,46px)] font-bold leading-tight">
                Vitals & coverage
              </motion.h2>

              <div className="mt-15 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,560px)_1fr]">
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
                    { k: 'Age', v: '8 Months' },
                    { k: 'Height', v: '25.7 cm' },
                    { k: 'Weight', v: '7.7 kg' },
                    { k: 'Eye Colour', v: 'Brown', dot: 'blue' as const },
                    { k: 'Hair', v: 'Brown / Black', dot: 'green' as const },
                    { k: 'Clothing Size', v: '6–9 Months' },
                    { k: 'Shoe Size', v: 'UK 1–2' },
                    { k: 'Location', v: 'London, UK' },
                    { k: 'Travel', v: 'United Kingdom · select EU corridors' },
                  ].map((row) => (
                    <div key={row.k} className="grid grid-cols-[44%_56%] border-b border-grey-light last:border-b-0 transition-colors hover:bg-blue-light/40">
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
                  aria-label="Booking focus areas"
                >
                  {[
                    { title: 'Premium baby apparel', desc: 'Hero SKUs, lookbooks, and supporting detail shots.', tone: 'blue' as const, Icon: Shirt },
                    { title: 'Digital-first campaigns', desc: 'Reels-ready blocking and guardian-approved scripts.', tone: 'green' as const, Icon: Camera },
                    { title: 'Print & prestige editorials', desc: 'Long-form narratives with heirloom styling.', tone: 'teal' as const, Icon: BookOpen },
                    { title: 'Safeguarding & consent', desc: 'Chaperoned sets, documented releases, paced breaks.', tone: 'blue' as const, Icon: Shield },
                  ].map(({ title, desc, tone, Icon }) => (
                    <li
                      key={title}
                      className={`flex gap-5 rounded-xl border px-7 py-6 transition-all hover:-translate-y-0.5 ${
                        tone === 'blue'
                          ? 'border-blue-border bg-blue-box'
                          : tone === 'green'
                            ? 'border-green-border bg-green-box'
                            : 'border-[#94d0dc] bg-teal-light'
                      }`}
                    >
                      <Icon className="mt-0.5 size-5 shrink-0 text-blue-deep" aria-hidden strokeWidth={1.5} />
                      <div>
                        <span className="text-[13px] font-semibold">{title}</span>
                        <p className="mt-3 text-[12px] leading-relaxed font-light text-grey-mid">{desc}</p>
                      </div>
                    </li>
                  ))}
                </motion.ul>
              </div>
            </div>
          </section>

          {/* CTA banner */}
          <section aria-label="Booking call to action" className="border-y border-grey-light bg-blue-deep px-6 py-16 md:px-[80px]">
            <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
              <div>
                <p className="text-[10px] font-bold tracking-[0.25em] text-blue-border uppercase">Available for bookings</p>
                <h2 className="mt-3 font-serif text-[clamp(24px,3vw,36px)] font-bold text-white">
                  Winter & spring campaign windows open
                </h2>
                <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/75">
                  Share your brief and receive a thoughtful response within one business day.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-white px-8 py-4 text-[12px] font-semibold tracking-[0.16em] text-blue-deep uppercase transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                Start an enquiry
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" aria-labelledby="contact-heading" className="bg-grey-xlight/40 px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-20 lg:grid-cols-[1fr_1.1fr]">
              <div className="space-y-10">
                <div>
                  <motion.div {...fadeUp}>
                    <SectionLabel>Contact</SectionLabel>
                  </motion.div>
                  <motion.h2 {...fadeUp} id="contact-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                    Let&apos;s plan the next shoot
                  </motion.h2>
                  <motion.p {...fadeUp} className="mt-6 max-w-[540px] text-[16px] leading-[1.8] font-light text-grey-mid">
                    Share creative references, timelines, talent releases, or travel notes — the team responds within one business day.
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
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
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
                    <Instagram aria-hidden size={14} /> Instagram
                  </a>
                  <a
                    href="https://youtube.com/@trayakshtrio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-grey-light bg-white px-4 py-2 text-[11px] font-semibold tracking-wide text-black"
                  >
                    <Youtube aria-hidden size={14} /> YouTube
                  </a>
                </motion.div>

                <motion.div
                  {...fadeUp}
                  className="inline-flex items-center gap-2 rounded-full border border-green-border bg-green-light px-4 py-2 text-[11px] font-semibold text-green-deep"
                >
                  <span className="status-dot-live size-2 rounded-full bg-green-mid" aria-hidden />
                  <Clock className="size-3.5" aria-hidden />
                  Responds within one business day
                </motion.div>
              </div>

              <motion.section
                initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reducedMotion ? 0.01 : 0.7 }}
                aria-labelledby="enquiry-form-title"
                className="rounded-2xl border border-grey-light bg-white p-8 shadow-lg md:p-10"
              >
                <p id="enquiry-form-title" className="font-serif text-[22px] font-bold text-black">
                  Booking enquiry
                </p>
                <p className="mt-3 text-[13px] font-light text-grey-mid">
                  Tell us about your campaign — we&apos;ll follow up with availability and next steps.
                </p>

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
                      Project type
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
                      Creative brief
                    </label>
                    <textarea id="enquiry-message" name="message" rows={4} minLength={20} required className="min-h-[120px] resize-y rounded-[4px] border-[1.5px] border-grey-light bg-grey-xlight p-[12px_16px] text-sm transition-colors focus:border-blue-mid focus:bg-white focus:ring-[3px] focus:ring-blue-mid/10" placeholder="Brief us on tonal direction, wardrobe, deliverables…" />
                  </div>
                  <button
                    type="submit"
                    disabled={formStatus === 'success'}
                    className={`flex w-full items-center justify-center gap-2 rounded-[6px] py-[14px] text-[12px] font-bold tracking-[0.2em] text-white uppercase transition-all ${formStatus === 'success' ? 'bg-green-mid' : 'bg-blue-deep hover:bg-blue-mid hover:-translate-y-px hover:shadow-[0_10px_28px_rgba(14,77,122,0.28)]'}`}
                  >
                    {formStatus === 'success' ? (
                      <>
                        <CheckCircle2 className="size-4" aria-hidden />
                        Enquiry received
                      </>
                    ) : (
                      <>
                        Send enquiry
                        <ArrowRight className="size-4" aria-hidden />
                      </>
                    )}
                  </button>
                </form>
              </motion.section>
            </div>
          </section>
        </main>

        <footer className="bg-black px-8 py-14 md:px-[80px]" role="contentinfo">
          <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-10 md:flex-row md:justify-between">
            <div className="text-center md:text-left">
              <p className="font-serif text-[18px] font-bold text-white">Trayaksh Singh</p>
              <p className="mt-2 text-[12px] text-white/55">Baby model · London, UK</p>
            </div>
            <div className="flex gap-8 text-white">
              <a href="https://www.instagram.com/trayakshtrio" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white/80" aria-label="Instagram">
                <Instagram className="size-6" aria-hidden strokeWidth={1.5} />
              </a>
              <a href="https://youtube.com/@trayakshtrio" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white/80" aria-label="YouTube">
                <Youtube className="size-6" aria-hidden strokeWidth={1.5} />
              </a>
              <a href="mailto:trayakshsinghjadav@gmail.com" className="transition-colors hover:text-white/80" aria-label="Email">
                <Mail className="size-6" aria-hidden strokeWidth={1.5} />
              </a>
              <a href="https://github.com/gnaneshwer23/trayakshsingh" target="_blank" rel="noopener noreferrer" className="text-white/70 transition-colors hover:text-white" aria-label="Portfolio source on GitHub">
                <Github className="size-6" aria-hidden strokeWidth={1.5} />
              </a>
            </div>
          </div>
          <p className="mx-auto mt-12 max-w-[1240px] border-t border-white/10 pt-8 text-center text-[11px] tracking-[0.16em] text-white/45 uppercase">
            &copy; 2026 Trayaksh Singh · Guardian-supervised sessions · London production desk
          </p>
        </footer>
      </div>
    </>
  );
}
