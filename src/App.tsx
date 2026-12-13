import { srcSet } from './img';
import publicProfile from './generated/public-profile.json';
import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  Instagram,
  Youtube,
  Sparkles,
  HeartHandshake,
  Clapperboard,
  Menu,
  X,
  Camera,
  Clock,
  ChevronLeft,
  ChevronRight,
  Film,
  Video,
  Star,
  Users,
  User,
  Globe,
  Shield,
} from 'lucide-react';
import { GALLERY_PHOTOS, HERO_PHOTO, uniqueByHash } from './gallery-data';

const CONTACT_EMAIL = 'trayakshsinghjadav@gmail.com';
const CONTACT_PHONE = '+44 7553 886 303';
const CONTACT_MAIL_HREF =
  'mailto:trayakshsinghjadav@gmail.com?subject=Trayaksh%20Singh%20%E2%80%94%20casting%20enquiry';
const CONTACT_PHONE_HREF = 'tel:+447553886303';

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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allGalleryPhotos = useMemo(() => uniqueByHash(GALLERY_PHOTOS), []);
  const [ageFilter, setAgeFilter] = useState<'all' | 'undated' | number>('all');
  const ageGroups = useMemo(() => {
    const months = Array.from(new Set<number>(allGalleryPhotos.flatMap((p) => (p.ageMonths === null ? [] : [p.ageMonths])))).sort((a, b) => b - a);
    const undated = allGalleryPhotos.filter((p) => p.ageMonths === null).length;
    return { months, undated };
  }, [allGalleryPhotos]);
  const galleryPhotos = useMemo(
    () =>
      ageFilter === 'all'
        ? allGalleryPhotos
        : allGalleryPhotos.filter((p) => (ageFilter === 'undated' ? p.ageMonths === null : p.ageMonths === ageFilter)),
    [allGalleryPhotos, ageFilter],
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

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Opportunities', href: '#opportunities' },
    { label: 'Profile', href: '#profile' },
    { label: 'Books', href: '/books' },
    { label: 'Contact', href: '#contact' },
  ] as const;

  const stats = [
    { label: 'Age', value: publicProfile.ageBand },
    { label: 'Based in', value: publicProfile.location },
    { label: 'Seeking', value: 'Model · Film · TV' },
    { label: 'Status', value: 'Guardian-led' },
  ];

  const bookingSteps = [
    { step: '01', title: 'Email or call', detail: 'Share the role, campaign, dates, location, and usage rights.' },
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
      text: 'Natural expressions and calm energy that read on film and in stills.',
    },
    {
      Icon: HeartHandshake,
      title: 'Guardian-led representation',
      text: 'Parent contact for consent, scheduling, and safeguarding on every project.',
    },
    {
      Icon: Clapperboard,
      title: 'Set-friendly temperament',
      text: 'Comfortable with wardrobe changes, lighting, and paced production days.',
    },
  ];

  const profileSnapshot = [
    { label: 'Age', value: publicProfile.ageBand },
    { label: 'Based in', value: 'London' },
    { label: 'Eyes', value: publicProfile.eyes },
    { label: 'Walking', value: 'Confidently' },
  ];

  const profileGroups = [
    {
      title: 'Identity',
      Icon: User,
      tone: 'blue' as const,
      rows: [
        { k: 'Name', v: publicProfile.displayName },
        { k: 'Age', v: publicProfile.ageBand },
      ],
    },
    {
      title: 'Look',
      Icon: Sparkles,
      tone: 'teal' as const,
      rows: [
        { k: 'Eye colour', v: publicProfile.eyes, swatch: '#6b4423' },
        { k: 'Hair', v: publicProfile.hair, swatch: '#2c1810' },
      ],
    },
    {
      title: 'Skills & temperament',
      Icon: Camera,
      tone: 'green' as const,
      rows: publicProfile.skills.map((s) => ({ k: s, v: '✓' })),
    },
    {
      title: 'Production',
      Icon: Globe,
      tone: 'blue' as const,
      rows: [
        { k: 'Ethnicity / look', v: 'South Asian' },
        { k: 'Languages', v: 'English · Hindi (household)' },
        { k: 'Location', v: 'London, UK' },
        { k: 'Travel', v: 'UK · select EU corridors' },
        { k: 'Work permit', v: 'UK citizen' },
        { k: 'Representation', v: 'Guardian-led — see contact' },
      ],
    },
  ];

  const contactChannels = [
    {
      label: 'Email',
      value: CONTACT_EMAIL,
      href: CONTACT_MAIL_HREF,
      hint: 'Best for casting briefs, digitals & availability',
      action: 'Send email',
      Icon: Mail,
      tone: 'blue' as const,
    },
    {
      label: 'Phone',
      value: CONTACT_PHONE,
      href: CONTACT_PHONE_HREF,
      hint: 'For urgent enquiries & quick questions',
      action: 'Call now',
      Icon: Phone,
      tone: 'green' as const,
    },
  ];

  const contactTips = [
    'Project type — modeling, film, TV, or commercial',
    'Proposed dates, location & schedule',
    'Role outline, usage rights & deliverables',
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
                srcSet={srcSet(lightboxPhoto.src)}
                sizes="(max-width: 768px) 100vw, 80vw"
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
                aria-label="Contact"
              >
                Contact
              </a>
              <a
                href="#contact"
                className="hidden rounded-[4px] bg-blue-deep px-[26px] py-2.5 text-[12px] font-medium tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid hover:-translate-y-px md:inline-flex touch-manipulation items-center justify-center min-h-11"
              >
                Contact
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
                    Contact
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
                  London-based baby talent for modeling, film, television, and brand work —
                  guardian-supervised and comfortable on set.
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
                    srcSet={srcSet(HERO_PHOTO.src)}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    alt={HERO_PHOTO.alt}
                    className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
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
          <section id="about" aria-labelledby="about-heading" className="border-b border-grey-light bg-linear-to-b from-white via-off-white/40 to-white px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20 lg:items-end">
                <div>
                  <motion.div {...fadeUp}>
                    <SectionLabel>About Trayaksh</SectionLabel>
                  </motion.div>
                  <motion.h2 {...fadeUp} id="about-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-[1.18]">
                    A calm, expressive presence
                    <span className="mt-3 block font-cormorant text-[clamp(26px,2.9vw,40px)] font-light text-teal">
                      for castings, campaigns & screen work
                    </span>
                  </motion.h2>
                </div>

                <motion.div
                  {...fadeUp}
                  className="border-grey-light lg:border-l lg:pl-10 lg:py-1"
                >
                  <p className="text-[15px] leading-[1.9] font-light text-grey-mid">
                    Trayaksh brings a warm on-camera manner and natural expressiveness — well suited to
                    story-led scenes, family campaigns, and premium brand work across the UK.
                  </p>
                  <p className="mt-5 text-[15px] leading-[1.9] font-light text-grey-mid">
                    All scheduling runs through his guardians, with consent, chaperone cover, and
                    age-appropriate hours agreed before any audition or shoot.
                  </p>
                </motion.div>
              </div>

              <motion.div
                {...fadeUp}
                className="mt-12 h-px w-full bg-linear-to-r from-transparent via-grey-light to-transparent"
                aria-hidden
              />

              <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
                {aboutHighlights.map(({ Icon, title, text }, index) => (
                  <motion.li
                    key={title}
                    {...fadeUp}
                    transition={{ ...fadeUp.transition, delay: reducedMotion ? 0 : index * 0.08 }}
                    className="h-full"
                  >
                    <article className="flex h-full flex-col rounded-2xl border border-grey-light bg-white p-7 shadow-[0_12px_40px_rgba(15,74,117,0.06)] transition-all hover:-translate-y-1 hover:border-blue-border hover:shadow-[0_16px_48px_rgba(15,74,117,0.1)]">
                      <span
                        className={`inline-flex size-12 items-center justify-center rounded-full ${
                          index === 0
                            ? 'bg-blue-light text-blue-deep'
                            : index === 1
                              ? 'bg-green-light text-green-deep'
                              : 'bg-teal-light text-teal'
                        }`}
                      >
                        <Icon className="size-5" aria-hidden strokeWidth={1.5} />
                      </span>
                      <h3 className="mt-6 font-serif text-[18px] font-bold leading-snug">{title}</h3>
                      <p className="mt-3 flex-1 text-[13px] leading-[1.75] text-grey-mid">{text}</p>
                    </article>
                  </motion.li>
                ))}
              </ul>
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
                Frames grouped by his age when they were taken. Tap any image to view full size; current digitals are on the booker page.
              </motion.p>

              <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter photos by age">
                {[
                  { key: 'all' as const, label: 'All', count: allGalleryPhotos.length },
                  ...ageGroups.months.map((m) => ({
                    key: m,
                    label: `${m} months`,
                    count: allGalleryPhotos.filter((p) => p.ageMonths === m).length,
                  })),
                  ...(ageGroups.undated ? [{ key: 'undated' as const, label: 'Undated', count: ageGroups.undated }] : []),
                ].map(({ key, label, count }) => (
                  <button
                    key={String(key)}
                    type="button"
                    aria-pressed={ageFilter === key}
                    onClick={() => {
                      setAgeFilter(key);
                      setLightboxIndex(null);
                    }}
                    className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition-colors ${
                      ageFilter === key
                        ? 'border-blue-deep bg-blue-deep text-white'
                        : 'border-grey-light bg-white text-grey-mid hover:border-blue-border hover:text-blue-deep'
                    }`}
                  >
                    {label} <span className="opacity-60">{count}</span>
                  </button>
                ))}
              </div>

              <motion.div
                layout
                className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 auto-rows-fr"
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
                        {photo.ageMonths !== null && (
                          <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-blue-deep shadow-sm">
                            {photo.ageMonths} mo
                          </span>
                        )}
                        <img
                          src={photo.src}
                          srcSet={srcSet(photo.src)}
                          sizes="(max-width: 768px) 50vw, 25vw"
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
                Modeling, screen work, and brand collaborations — reviewed for age-appropriateness
                and safe working conditions.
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
                  <SectionLabel>How to reach us</SectionLabel>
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
                    See the profile section for vitals, or contact us directly with your brief.
                  </p>
                </div>
                <a
                  href="#contact"
                  className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-blue-deep px-6 py-3 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid md:mt-0"
                >
                  Contact details
                  <ArrowRight className="size-3.5" aria-hidden />
                </a>
              </motion.div>
            </div>
          </section>

          {/* Profile */}
          <section id="profile" aria-labelledby="profile-heading" className="grain-overlay border-y border-grey-light bg-[#fdfefe] px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20 lg:items-end">
                <div>
                  <motion.div {...fadeUp}>
                    <SectionLabel tone="teal">Model dossier</SectionLabel>
                  </motion.div>
                  <motion.h2 {...fadeUp} id="profile-heading" className="font-serif text-[clamp(28px,3.5vw,46px)] font-bold leading-tight">
                    Casting profile & vitals
                  </motion.h2>
                </div>
                <motion.p {...fadeUp} className="border-grey-light text-[15px] leading-[1.85] text-grey-mid lg:border-l lg:pl-10 lg:py-1">
                  Snapshot for agencies, casting directors, and production teams.
                  Current sizes, measurements and dated monthly digitals are shared through a private booker link.
                </motion.p>
              </div>

              <motion.dl
                {...fadeUp}
                className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
                aria-label="Key vitals at a glance"
              >
                {profileSnapshot.map(({ label, value }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-blue-border bg-blue-box/70 px-5 py-5 text-center shadow-[0_8px_28px_rgba(15,74,117,0.06)]"
                  >
                    <dt className="text-[10px] font-bold tracking-[0.2em] text-blue-mid uppercase">{label}</dt>
                    <dd className="mt-2 font-serif text-[clamp(1.15rem,2.2vw,1.45rem)] font-bold text-blue-deep">{value}</dd>
                  </div>
                ))}
              </motion.dl>

              <div className="mt-10 overflow-hidden rounded-2xl border border-grey-light bg-white shadow-[0_16px_56px_rgba(15,74,117,0.08)]">
                <div className="flex flex-col gap-3 border-b border-grey-light bg-linear-to-r from-blue-deep to-[#14788c] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.22em] text-white/70 uppercase">Casting sheet</p>
                    <p className="mt-1 font-serif text-xl font-bold text-white">Trayaksh Singh</p>
                  </div>
                  <p className="inline-flex items-center gap-2 self-start rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white/90 sm:self-auto">
                    <Shield className="size-3.5" aria-hidden />
                    Guardian-supervised · London, UK
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
                  {profileGroups.map(({ title, Icon, tone, rows }) => (
                    <div
                      key={title}
                      className="border-b border-grey-light p-6 md:border-b-0 md:[&:nth-child(-n+2)]:border-b md:[&:nth-child(odd)]:border-r"
                    >
                      <div className="mb-5 flex items-center gap-3">
                        <span
                          className={`inline-flex size-9 items-center justify-center rounded-full ${
                            tone === 'blue'
                              ? 'bg-blue-light text-blue-deep'
                              : tone === 'green'
                                ? 'bg-green-light text-green-deep'
                                : 'bg-teal-light text-teal'
                          }`}
                        >
                          <Icon className="size-4" aria-hidden strokeWidth={1.5} />
                        </span>
                        <h3 className="text-[11px] font-bold tracking-[0.18em] text-grey-mid uppercase">{title}</h3>
                      </div>
                      <dl className="space-y-3">
                        {rows.map((row) => (
                          <div key={row.k} className="flex items-baseline justify-between gap-4 border-b border-grey-light/80 pb-3 last:border-b-0 last:pb-0">
                            <dt className="shrink-0 text-[12px] text-grey-mid">{row.k}</dt>
                            <dd className="flex items-center gap-2 text-right text-[14px] font-medium text-black">
                              {'swatch' in row && row.swatch && (
                                <span
                                  className="size-3 shrink-0 rounded-full ring-1 ring-black/10"
                                  style={{ backgroundColor: row.swatch }}
                                  aria-hidden
                                />
                              )}
                              {row.v}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                {...fadeUp}
                className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-green-border bg-green-box/50 px-6 py-6 sm:flex-row sm:items-center sm:px-8"
              >
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-green-deep uppercase">Need more?</p>
                  <p className="mt-2 font-serif text-lg font-bold text-blue-deep">
                    Request the private booker link
                  </p>
                  <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-grey-mid">
                    Agencies and casting teams get current measurements, monthly digitals, a comp card PDF and the licence pack. Email with your agency or project and we'll send the link.
                  </p>
                </div>
                <a
                  href={CONTACT_MAIL_HREF}
                  className="inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-blue-deep px-6 py-3 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid"
                >
                  Request booker link
                  <Mail className="size-3.5" aria-hidden />
                </a>
              </motion.div>
            </div>
          </section>

          {/* Books */}

          {/* Contact */}
          <section id="contact" aria-labelledby="contact-heading" className="bg-linear-to-b from-grey-xlight/60 via-white to-off-white px-6 py-[100px] md:px-[80px]">
            <div className="mx-auto max-w-[1240px]">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20 lg:items-end">
                <div>
                  <motion.div {...fadeUp}>
                    <SectionLabel tone="green">Contact</SectionLabel>
                  </motion.div>
                  <motion.h2 {...fadeUp} id="contact-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
                    Email or call
                  </motion.h2>
                </div>
                <motion.p {...fadeUp} className="border-grey-light text-[15px] leading-[1.85] text-grey-mid lg:border-l lg:pl-10 lg:py-1">
                  All communication runs through Trayaksh&apos;s parent/guardian — for castings,
                  availability, consent, and safeguarding on every project.
                </motion.p>
              </div>

              <motion.div
                {...fadeUp}
                className="mt-12 overflow-hidden rounded-2xl border border-grey-light bg-white shadow-[0_16px_56px_rgba(15,74,117,0.08)]"
              >
                <div className="flex flex-col gap-3 border-b border-grey-light bg-linear-to-r from-green-deep to-blue-deep px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.22em] text-white/70 uppercase">Parent / guardian contact</p>
                    <p className="mt-1 font-serif text-xl font-bold text-white">Reach out directly</p>
                  </div>
                  <p className="inline-flex items-center gap-2 self-start rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white/90 sm:self-auto">
                    <span className="status-dot-live size-2 rounded-full bg-green-mid" aria-hidden />
                    <Clock className="size-3.5" aria-hidden />
                    Responds within one business day
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-0 md:grid-cols-2">
                  {contactChannels.map(({ label, value, href, hint, action, Icon, tone }) => (
                    <li key={label} className="border-b border-grey-light md:border-b-0 md:[&:first-child]:border-r">
                      <a
                        href={href}
                        className={`group flex h-full flex-col px-6 py-8 transition-colors sm:px-8 sm:py-10 ${
                          tone === 'blue' ? 'hover:bg-blue-light/35' : 'hover:bg-green-light/40'
                        }`}
                      >
                        <span
                          className={`inline-flex size-14 items-center justify-center rounded-full ${
                            tone === 'blue' ? 'bg-blue-light text-blue-deep' : 'bg-green-light text-green-deep'
                          }`}
                        >
                          <Icon className="size-6" aria-hidden strokeWidth={1.5} />
                        </span>
                        <p className="mt-6 text-[10px] font-bold tracking-[0.2em] text-grey-mid uppercase">{label}</p>
                        <p className="mt-2 font-serif text-[clamp(1.15rem,2.5vw,1.5rem)] font-bold text-blue-deep break-all sm:break-normal">
                          {value}
                        </p>
                        <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-grey-mid">{hint}</p>
                        <span
                          className={`mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase ${
                            tone === 'blue' ? 'text-blue-mid' : 'text-green-mid'
                          }`}
                        >
                          {action}
                          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-1 border-t border-grey-light sm:grid-cols-2">
                  <div className="flex items-center gap-4 border-b border-grey-light px-6 py-5 sm:border-b-0 sm:border-r sm:px-8">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-teal-light text-teal">
                      <MapPin aria-hidden strokeWidth={1.5} className="size-5" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.18em] text-grey-mid uppercase">Based in</p>
                      <p className="mt-1 text-[15px] font-semibold text-black">London, United Kingdom</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 px-6 py-5 sm:px-8">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-light text-blue-deep">
                      <HeartHandshake aria-hidden strokeWidth={1.5} className="size-5" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.18em] text-grey-mid uppercase">Representation</p>
                      <p className="mt-1 text-[15px] font-semibold text-black">Guardian-led on all projects</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                {...fadeUp}
                className="mt-8 rounded-2xl border border-grey-light bg-white px-6 py-6 sm:px-8"
              >
                <p className="text-[10px] font-bold tracking-[0.2em] text-blue-mid uppercase">Include in your message</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                  {contactTips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-grey-mid">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-green-mid" aria-hidden />
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div {...fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <p className="w-full text-center text-[10px] font-bold tracking-[0.2em] text-grey-mid uppercase sm:w-auto sm:pr-2">
                  Follow
                </p>
                <a
                  href="https://www.instagram.com/trayakshtrio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[11px] font-semibold tracking-wide text-white transition-transform hover:-translate-y-0.5"
                >
                  <Instagram aria-hidden size={14} /> Instagram
                </a>
                <a
                  href="https://youtube.com/@trayakshtrio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-grey-light bg-white px-5 py-2.5 text-[11px] font-semibold tracking-wide text-black transition-transform hover:-translate-y-0.5"
                >
                  <Youtube aria-hidden size={14} /> YouTube
                </a>
              </motion.div>
            </div>
          </section>
        </main>

        <footer className="bg-black px-8 py-14 md:px-[80px]" role="contentinfo">
          <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-10 md:flex-row md:justify-between">
            <div className="text-center md:text-left">
              <p className="font-serif text-[18px] font-bold text-white">Trayaksh Singh</p>
              <p className="mt-2 text-[12px] text-white/55">Baby model · Film · TV · London, UK</p>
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
