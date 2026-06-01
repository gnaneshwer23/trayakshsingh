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
  Film,
  Video,
  Star,
  Users,
} from 'lucide-react';
import { GALLERY_PHOTOS, HERO_PHOTO, uniqueByHash } from './gallery-data';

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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryPhotos = useMemo(() => uniqueByHash(GALLERY_PHOTOS), []);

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
          setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryPhotos.length));
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((i) =>
            i === null ? null : (i - 1 + galleryPhotos.length) % galleryPhotos.length,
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
  }, [mobileNavOpen, lightboxIndex, galleryPhotos.length, closeLightbox]);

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
    { label: 'Gallery', href: '#gallery' },
    { label: 'Opportunities', href: '#opportunities' },
    { label: 'Profile', href: '#profile' },
    { label: 'Contact', href: '#contact' },
  ] as const;

  const stats = [
    { label: 'Age', value: '8 months' },
    { label: 'Based in', value: 'London, UK' },
    { label: 'Seeking', value: 'Model · Film · TV' },
    { label: 'Status', value: 'Open to castings' },
  ];

  const bookingSteps = [
    { step: '01', title: 'Share the brief', detail: 'Role, campaign, dates, location, and usage rights.' },
    { step: '02', title: 'Confirm logistics', detail: 'Guardian consent, chaperone plan, travel, and schedule.' },
    { step: '03', title: 'On set or location', detail: 'Paced sessions with breaks — comfort and safety first.' },
    { step: '04', title: 'Deliverables', detail: 'Selects, footage, or usage cleared per agreed terms.' },
  ];

  const opportunities = [
    {
      Icon: Camera,
      title: 'Baby & child modeling',
      detail: 'Lookbooks, catalogues, ecommerce, and premium apparel campaigns.',
      tint: 'blue' as const,
    },
    {
      Icon: Film,
      title: 'Film & television',
      detail: 'Featured roles, background casting, and family-led narrative scenes.',
      tint: 'teal' as const,
    },
    {
      Icon: Video,
      title: 'Commercials & ads',
      detail: 'TV spots, streaming ads, social-first brand films, and product hero work.',
      tint: 'green' as const,
    },
    {
      Icon: Clapperboard,
      title: 'Music videos & content',
      detail: 'Short-form storytelling, reels, and creator-led production days.',
      tint: 'blue' as const,
    },
    {
      Icon: Star,
      title: 'Editorial & print',
      detail: 'Magazines, parenting editorials, and prestige long-form features.',
      tint: 'teal' as const,
    },
    {
      Icon: Users,
      title: 'Brand & lifestyle',
      detail: 'Family campaigns, nursery brands, travel, and location-led storytelling.',
      tint: 'green' as const,
    },
  ];

  const aboutHighlights = [
    {
      Icon: Sparkles,
      title: 'Camera-ready presence',
      text: 'Natural expressions, steady eye-line, and calm energy that reads on film and in stills.',
    },
    {
      Icon: HeartHandshake,
      title: 'Guardian-led representation',
      text: 'All enquiries routed through carers — consent, scheduling, and safeguarding handled upfront.',
    },
    {
      Icon: Clapperboard,
      title: 'Set-friendly temperament',
      text: 'Comfortable with lighting changes, wardrobe swaps, and longer production days when paced well.',
    },
  ];

  const specialtyChips = [
    { title: 'Expressive range', detail: 'Smiles, curiosity, and gentle reactions suited to story-led work.' },
    { title: 'Production discipline', detail: 'Settle-in time, breaks, and clear communication with directors.' },
    { title: 'London & UK travel', detail: 'Metropolitan shoots plus sensible same-day travel across the UK.' },
    { title: 'Portfolio-ready', detail: 'Digitals, gallery frames, and vitals available for casting submissions.' },
  ];

  const lightboxPhoto = lightboxIndex !== null ? galleryPhotos[lightboxIndex] : null;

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
            {galleryPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((i) => (i === null ? null : (i - 1 + galleryPhotos.length) % galleryPhotos.length));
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
                    setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryPhotos.length));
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
                <p className="font-serif text-lg font-bold text-white">{lightboxPhoto.title}</p>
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
                aria-label="Submit enquiry"
              >
                Enquire
              </a>
              <a
                href="#contact"
                className="hidden rounded-[4px] bg-blue-deep px-[26px] py-2.5 text-[12px] font-medium tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid hover:-translate-y-px md:inline-flex touch-manipulation items-center justify-center min-h-11"
              >
                Submit enquiry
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
                    Submit enquiry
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
                  Baby model · Film · TV · London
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
                    Open to modeling, film & on-camera work
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: heroDelayBase + (reducedMotion ? 0 : 0.3), duration: reducedMotion ? 0.05 : 0.6 }}
                  className="mb-11 max-w-[32rem] text-[15px] leading-[1.82] tracking-[0.01em] text-grey-mid"
                >
                  A London-based baby talent represented with care — available for modeling castings,
                  commercials, film and television, and brand campaigns. Guardian-supervised, portfolio-ready,
                  and comfortable on set.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: heroDelayBase + (reducedMotion ? 0 : 0.45), duration: reducedMotion ? 0.05 : 0.6 }}
                  className="flex flex-wrap items-center gap-4 md:gap-5"
                >
                  <a
                    href="#gallery"
                    className="inline-flex items-center gap-2.5 rounded-[4px] bg-blue-deep px-8 py-[15px] text-[12px] font-semibold tracking-[0.18em] text-white uppercase transition-all hover:bg-blue-mid hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(14,77,122,0.28)]"
                  >
                    View gallery
                    <ArrowRight className="size-[14px]" aria-hidden />
                  </a>
                  <a
                    href="#opportunities"
                    className="inline-flex items-center gap-2 rounded-[4px] border-[1.5px] border-grey-light px-8 py-[15px] text-[12px] font-medium tracking-[0.16em] uppercase transition-all hover:border-blue-border hover:bg-blue-light hover:text-blue-deep"
                  >
                    View opportunities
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
                    <p className="font-serif text-[16px] font-bold text-white">{HERO_PHOTO.title}</p>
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
                A calm, expressive presence
                <span className="mt-3 block font-cormorant text-[clamp(26px,2.9vw,40px)] font-light text-teal">
                  for castings, campaigns & screen work
                </span>
              </motion.h2>

              <div className="mt-15 grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_300px_320px]">
                <div className="space-y-5 lg:col-span-1">
                  {[
                    'Trayaksh is seeking modeling, film, television, and commercial opportunities across the UK. With a warm on-camera manner and natural expressiveness, he is well suited to story-led scenes, family campaigns, and premium brand work.',
                    'Every enquiry is managed through his guardians — covering consent forms, chaperone arrangements, travel, and age-appropriate scheduling before any audition or shoot day.',
                    'Casting directors, agencies, and producers can request digitals, full vitals, and additional frames from the gallery. The team responds promptly with availability and logistical clarity.',
                  ].map((text) => (
                    <motion.p key={text} {...fadeUp} className="text-[15px] leading-[1.9] font-light text-grey-mid">
                      {text}
                    </motion.p>
                  ))}
                </div>

                <motion.figure
                  {...fadeUp}
                  className="overflow-hidden rounded-2xl border border-grey-light shadow-md lg:row-span-2"
                >
                  <img
                    src="/images/hastings-editorial.png"
                    alt="Trayaksh laughing on location in a GAP hoodie — suitable for film and modeling castings"
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                  />
                  <figcaption className="border-t border-grey-light bg-off-white px-4 py-3 text-[11px] leading-relaxed text-grey-mid">
                    Location frame · expressive range · guardian-supervised
                  </figcaption>
                </motion.figure>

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

          {/* Gallery */}
          <section id="gallery" aria-labelledby="gallery-heading" className="grain-overlay border-y border-grey-light bg-[#fdfefe] px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.div {...fadeUp}>
                <SectionLabel tone="teal">Gallery</SectionLabel>
              </motion.div>
              <motion.h2 {...fadeUp} id="gallery-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                Portfolio & digitals
              </motion.h2>
              <motion.p {...fadeUp} className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-grey-mid">
                A selection of recent frames for casting review — lifestyle, location, apparel, and family-led scenes.
                Tap any image to view full size. Additional digitals available on request.
              </motion.p>

              <motion.div
                layout
                className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 auto-rows-fr"
              >
                <AnimatePresence mode="popLayout">
                  {galleryPhotos.map((photo, i) => (
                    <motion.button
                      key={photo.id}
                      type="button"
                      layout
                      initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
                      transition={{ duration: reducedMotion ? 0.01 : 0.35 }}
                      onClick={() => setLightboxIndex(i)}
                      className="group relative overflow-hidden rounded-xl border border-grey-light bg-grey-xlight text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-blue-mid/25"
                      aria-label={`View ${photo.title}`}
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/30 to-transparent px-4 pb-4 pt-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                          <p className="text-[13px] font-semibold text-white">{photo.title}</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* Opportunities */}
          <section id="opportunities" aria-labelledby="opportunities-heading" className="bg-linear-to-b from-off-white via-white to-blue-light/35 px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.div {...fadeUp}>
                <SectionLabel tone="green">Opportunities</SectionLabel>
              </motion.div>
              <motion.h2 {...fadeUp} id="opportunities-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                Open to the right projects
              </motion.h2>
              <motion.p {...fadeUp} className="mt-4 max-w-[600px] text-[15px] leading-relaxed text-grey-mid">
                Trayaksh is actively seeking modeling castings, screen work, and brand collaborations.
                All projects are reviewed for age-appropriateness, guardian consent, and safe working conditions.
              </motion.p>

              <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {opportunities.map(({ title, detail, tint, Icon }) => (
                  <motion.li
                    {...fadeUp}
                    key={title}
                    className={`rounded-xl border p-7 transition-all hover:-translate-y-0.5 hover:shadow-md ${
                      tint === 'blue'
                        ? 'border-blue-border bg-blue-light/55'
                        : tint === 'green'
                          ? 'border-green-border bg-green-light/65'
                          : 'border-[#94d0dc] bg-teal-light/70'
                    }`}
                  >
                    <Icon className="size-6 text-blue-deep" aria-hidden strokeWidth={1.5} />
                    <h3 className="mt-5 text-[16px] font-semibold">{title}</h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-grey-mid">{detail}</p>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-20">
                <motion.div {...fadeUp}>
                  <SectionLabel>How enquiries work</SectionLabel>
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

              <motion.div
                {...fadeUp}
                className="mt-16 rounded-2xl border border-blue-border bg-blue-box/80 px-8 py-8 md:flex md:items-center md:justify-between md:gap-10"
              >
                <div>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-blue-mid uppercase">For casting teams</p>
                  <p className="mt-3 font-serif text-xl font-bold text-blue-deep">
                    Digitals, vitals & full gallery available on request
                  </p>
                  <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-grey-mid">
                    Email with role brief, dates, and location. Parent/guardian will confirm consent and availability.
                  </p>
                </div>
                <a
                  href="#contact"
                  className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-blue-deep px-6 py-3 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid md:mt-0"
                >
                  Request casting pack
                  <ArrowRight className="size-3.5" aria-hidden />
                </a>
              </motion.div>
            </div>
          </section>

          {/* Profile */}
          <section id="profile" aria-labelledby="profile-heading" className="bg-white px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <motion.div {...fadeUp}>
                <SectionLabel>Model dossier</SectionLabel>
              </motion.div>
              <motion.h2 {...fadeUp} id="profile-heading" className="font-serif text-[clamp(28px,3.5vw,46px)] font-bold leading-tight">
                Casting profile & vitals
              </motion.h2>
              <motion.p {...fadeUp} className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-grey-mid">
                Key details for agencies, casting directors, and production teams. Updated snapshot — confirm current measurements when booking.
              </motion.p>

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
                    { k: 'Representation', v: 'Guardian-led (parent contact below)' },
                    { k: 'Languages', v: 'English · Hindi (household)' },
                    { k: 'Ethnicity / look', v: 'South Asian · brown eyes · dark hair' },
                    { k: 'Location', v: 'London, UK' },
                    { k: 'Travel', v: 'United Kingdom · select EU corridors' },
                    { k: 'Work permit', v: 'UK citizen · valid for domestic productions' },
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
                  aria-label="Suitable project types"
                >
                  {[
                    { title: 'Modeling & fashion', desc: 'Lookbooks, runway-style reveals, ecommerce, and catalogue.', tone: 'blue' as const, Icon: Camera },
                    { title: 'Film & television', desc: 'Short-form scenes, family narratives, and background casting.', tone: 'teal' as const, Icon: Film },
                    { title: 'Commercials & ads', desc: 'TV, streaming, social campaigns, and product storytelling.', tone: 'green' as const, Icon: Video },
                    { title: 'Safeguarding on set', desc: 'Licensed chaperone, consent forms, breaks, and age-appropriate hours.', tone: 'blue' as const, Icon: Shield },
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
                <p className="text-[10px] font-bold tracking-[0.25em] text-blue-border uppercase">Now accepting enquiries</p>
                <h2 className="mt-3 font-serif text-[clamp(24px,3vw,36px)] font-bold text-white">
                  Casting directors & producers welcome
                </h2>
                <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/75">
                  Modeling, film, TV, and commercial briefs reviewed within one business day.
                  Share role details, dates, and location to check availability.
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
                    Get in touch
                  </motion.h2>
                  <motion.p {...fadeUp} className="mt-6 max-w-[540px] text-[16px] leading-[1.8] font-light text-grey-mid">
                    For modeling castings, film and TV enquiries, or commercial briefs — reach out with project details.
                    Parent/guardian handles all communication and consent.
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
                  Casting & project enquiry
                </p>
                <p className="mt-3 text-[13px] font-light text-grey-mid">
                  Include role type, dates, location, and usage. We&apos;ll reply with availability and next steps.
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
                      {[
                        'Baby / child modeling',
                        'Film or television',
                        'Commercial or TV advert',
                        'Music video or digital content',
                        'Editorial or print',
                        'Brand / lifestyle campaign',
                        'Other opportunity',
                      ].map((opt) => (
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
                    <textarea id="enquiry-message" name="message" rows={4} minLength={20} required className="min-h-[120px] resize-y rounded-[4px] border-[1.5px] border-grey-light bg-grey-xlight p-[12px_16px] text-sm transition-colors focus:border-blue-mid focus:bg-white focus:ring-[3px] focus:ring-blue-mid/10" placeholder="Role, creative direction, dates, location, usage rights…" />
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
              <p className="mt-2 text-[12px] text-white/55">Baby model · Film · TV · London, UK</p>
              <p className="mt-1 text-[11px] text-white/40">Open to modeling, screen & commercial opportunities</p>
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
            &copy; 2026 Trayaksh Singh · Guardian-supervised · London, UK
          </p>
        </footer>
      </div>
    </>
  );
}
