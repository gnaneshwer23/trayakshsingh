import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { BookOpen, Search, X, ShoppingBag, Bell, ChevronDown, Package } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from './books-data';
import { BUNDLES, gbp, saving, setFor, type Bundle } from './bundles';

const NOTIFY_EMAIL = 'trayakshsinghjadav@gmail.com';
const PREVIEW_COUNT = 8;

const FORMAT_STYLE: Record<string, string> = {
  Paperback: 'bg-blue-light text-blue-deep border-blue-border',
  Kindle: 'bg-teal-light text-teal border-teal/30',
  'Printable PDF': 'bg-green-light text-green-deep border-green-border',
};

function notifyHref(p: Product) {
  const subject = encodeURIComponent(`Notify me: ${p.title} (${p.series})`);
  const body = encodeURIComponent(`Hi, please let me know when "${p.title}" is available.\n\nThank you!`);
  return `mailto:${NOTIFY_EMAIL}?subject=${subject}&body=${body}`;
}

function hasLinks(p: Product) {
  return Boolean(p.links.stripe || p.links.payhip || p.links.amazon || p.links.kindle || p.links.etsy);
}

function ProductCard({ p, onOpen }: { p: Product; onOpen: (p: Product) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(p)}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-grey-light bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-blue-mid/25"
      aria-label={`${p.title}: details`}
    >
      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-grey-xlight p-3">
        <img
          src={p.cover}
          alt={`Cover of ${p.title}`}
          width={p.w}
          height={p.h}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full rounded-[3px] object-contain shadow-md transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {hasLinks(p) ? (
          <span className="absolute top-2.5 right-2.5 rounded-full bg-green-mid px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-white uppercase shadow-sm">
            {(p.links.stripe || p.links.payhip) && p.price ? `Buy · ${p.price}` : 'Available'}
          </span>
        ) : (
          <span className="absolute top-2.5 right-2.5 rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-grey-mid uppercase shadow-sm">
            Coming soon
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        <p className="text-[9.5px] font-semibold tracking-[0.16em] text-teal uppercase">
          {p.series} · {p.id === 'fy-complete' ? 'All 3' : p.number}
        </p>
        <h4 className="font-serif text-[14px] leading-snug font-bold text-black">{p.title}</h4>
        <p className="line-clamp-2 text-[12px] leading-snug text-grey-mid">{p.subtitle}</p>
        <div className="mt-auto flex flex-wrap gap-1 pt-2">
          <span className="rounded-full border border-grey-light px-2 py-0.5 text-[10px] text-grey-mid">
            {p.category === 'parents' ? p.ages : `Ages ${p.ages}`}
          </span>
          {p.formats.map((f) => (
            <span key={f} className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${FORMAT_STYLE[f]}`}>
              {f}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

const COVER_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

function BundleCard({ b }: { b: Bundle }) {
  const covers = b.covers.map((id) => COVER_BY_ID.get(id)).filter(Boolean) as Product[];
  const best = b.id === 'bundle-everything';
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-sm ${
        best ? 'border-blue-deep ring-2 ring-blue-deep/15' : 'border-grey-light'
      }`}
    >
      {best && (
        <span className="absolute top-3 left-3 z-10 rounded-full bg-blue-deep px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-white uppercase">
          Best value
        </span>
      )}
      <span className="absolute top-3 right-3 z-10 rounded-full bg-green-mid px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-white uppercase">
        Save {saving(b)}%
      </span>
      <div className="relative flex h-[150px] items-end justify-center bg-grey-xlight pt-8" aria-hidden>
        {covers.map((p, i) => (
          <img
            key={p.id}
            src={p.cover}
            alt=""
            width={p.w}
            height={p.h}
            loading="lazy"
            decoding="async"
            className="-mx-3 h-[110px] w-auto rounded-[3px] object-contain shadow-md"
            style={{ transform: `rotate(${(i - 1) * 7}deg) translateY(${i === 1 ? -6 : 4}px)`, zIndex: i === 1 ? 2 : 1 }}
          />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-[9.5px] font-semibold tracking-[0.16em] text-teal uppercase">{b.id === 'fy-complete' ? 'For parents · 3 books in one' : `${b.count} printable books`}</p>
        <h4 className="font-serif text-[16px] leading-snug font-bold text-black">{b.name}</h4>
        <p className="text-[12.5px] leading-snug text-grey-mid">{b.blurb}</p>
        <p className="mt-auto pt-2">
          <span className="font-serif text-[22px] font-bold text-blue-deep">{gbp(b.price)}</span>{' '}
          <span className="text-[12px] text-grey-mid">
            <s>{gbp(b.value)}</s> bought separately
          </span>
        </p>
        <a
          href={b.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-blue-deep px-4 py-3 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid"
        >
          <ShoppingBag className="size-3.5" aria-hidden />
          Buy the set · {gbp(b.price)}
        </a>
      </div>
    </div>
  );
}

function BundleSection() {
  return (
    <div className="mt-10" aria-labelledby="sets-heading">
      <h3 id="sets-heading" className="flex items-center gap-2 font-serif text-[22px] font-bold text-blue-deep">
        <Package className="size-5 text-teal" aria-hidden />
        Complete sets
      </h3>
      <p className="mt-1 max-w-[680px] text-[13px] leading-relaxed text-grey-mid">
        Whole series in one download, for much less than buying books one at a time. You get one ZIP file with
        every book, or can download them singly.
      </p>
      <div className="-mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-5">
        {BUNDLES.map((b) => (
          <div key={b.id} className="w-[78%] shrink-0 snap-start sm:w-auto">
            <BundleCard b={b} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductDialog({ p, onClose }: { p: Product; onClose: () => void }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const printable = p.links.stripe || p.links.payhip;
  const set = setFor(p.id);
  const links = [
    printable && {
      label: p.price ? `Buy printable · ${p.price}` : 'Buy printable',
      href: printable,
      primary: true,
    },
    p.links.amazon && { label: 'Paperback on Amazon', href: p.links.amazon, primary: !printable },
    p.links.kindle && { label: 'Kindle edition', href: p.links.kindle, primary: false },
    p.links.etsy && { label: 'Printable on Etsy', href: p.links.etsy, primary: false },
  ].filter(Boolean) as { label: string; href: string; primary: boolean }[];

  return (
    <motion.div
      className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/70 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.01 : 0.2 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-dialog-title"
        className="relative grid max-h-[90vh] w-full max-w-[820px] grid-cols-1 gap-6 overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl md:grid-cols-[minmax(0,300px)_1fr] md:p-8"
        initial={{ y: reduced ? 0 : 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: reduced ? 0 : 24, opacity: 0 }}
        transition={{ duration: reduced ? 0.01 : 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 rounded-full p-2 text-grey-mid hover:bg-grey-xlight hover:text-black"
          aria-label="Close"
        >
          <X className="size-5" aria-hidden />
        </button>
        <div className="flex items-center justify-center rounded-xl bg-grey-xlight p-4">
          <img src={p.cover} alt={`Cover of ${p.title}`} width={p.w} height={p.h} className="max-h-[52vh] w-auto rounded shadow-lg" />
        </div>
        <div className="flex flex-col">
          <p className="text-[10px] font-bold tracking-[0.2em] text-teal uppercase">
            {p.series} · {p.id === 'fy-complete' ? 'Complete Edition' : `Book ${p.number}`}
          </p>
          <h3 id="book-dialog-title" className="mt-2 font-serif text-[26px] leading-tight font-bold">
            {p.title}
          </h3>
          <p className="mt-1 text-[14px] text-grey-mid">{p.subtitle}</p>
          <p className="mt-5 text-[14px] leading-[1.75] text-black/80">{p.blurb}</p>
          <dl className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-grey-light p-4 text-center">
            <div>
              <dt className="text-[9.5px] font-semibold tracking-[0.16em] text-grey-mid uppercase">{p.category === 'parents' ? 'For' : 'Ages'}</dt>
              <dd className="mt-1 font-serif text-[15px] font-bold">{p.category === 'parents' ? 'Parents' : p.ages}</dd>
            </div>
            <div>
              <dt className="text-[9.5px] font-semibold tracking-[0.16em] text-grey-mid uppercase">Pages</dt>
              <dd className="mt-1 font-serif text-[15px] font-bold">{p.pages}</dd>
            </div>
            <div>
              <dt className="text-[9.5px] font-semibold tracking-[0.16em] text-grey-mid uppercase">Formats</dt>
              <dd className="mt-1 font-serif text-[15px] font-bold">{p.formats.length}</dd>
            </div>
          </dl>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.formats.map((f) => (
              <span key={f} className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${FORMAT_STYLE[f]}`}>
                {f}
              </span>
            ))}
            {p.extra && (
              <span className="rounded-full border border-grey-light px-2.5 py-1 text-[11px] text-grey-mid">{p.extra}</span>
            )}
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5 md:mt-auto md:pt-6">
            {links.length > 0 ? (
              <>
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      l.primary
                        ? 'inline-flex items-center gap-2 rounded-[4px] bg-blue-deep px-5 py-3 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid'
                        : 'inline-flex items-center gap-2 rounded-[4px] border border-blue-border bg-white px-5 py-3 text-[11px] font-semibold tracking-[0.14em] text-blue-deep uppercase transition-colors hover:bg-blue-light'
                    }
                  >
                    <ShoppingBag className="size-3.5" aria-hidden />
                    {l.label}
                  </a>
                ))}
                {printable && (
                  <p className="w-full text-[12px] leading-relaxed text-grey-mid">
                    Secure checkout by Stripe, then an instant download. Prices include VAT where it applies.
                  </p>
                )}
                {printable && set && (
                  <a
                    href={set.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-lg border border-green-border bg-green-light px-4 py-3 text-[13px] leading-snug text-green-deep transition-colors hover:bg-green-light/60"
                  >
                    <strong>Or get all {set.count} in the series for {gbp(set.price)}</strong>, saving {saving(set)}% on
                    buying them one by one →
                  </a>
                )}
              </>
            ) : (
              <>
                <p className="w-full text-[13px] text-grey-mid">Coming soon to Amazon, Kindle and Etsy.</p>
                <a
                  href={notifyHref(p)}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-blue-deep px-5 py-3 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-all hover:bg-blue-mid"
                >
                  <Bell className="size-3.5" aria-hidden />
                  Notify me when it’s out
                </a>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Bookshelf() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<CategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [open, setOpen] = useState<Product | null>(null);

  const fadeUp = {
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-48px' },
    transition: { duration: reduced ? 0.01 : 0.7, ease: 'easeOut' as const },
  };

  const q = query.trim().toLowerCase();
  const matches = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          !q ||
          `${p.title} ${p.subtitle} ${p.series} ${p.blurb}`.toLowerCase().includes(q),
      ),
    [q],
  );

  const groups = CATEGORIES.filter((c) => active === 'all' || c.id === active)
    .map((c) => ({ ...c, items: matches.filter((p) => p.category === c.id) }))
    .filter((g) => g.items.length > 0);

  const total = PRODUCTS.length;

  return (
    <section
      id="books"
      aria-labelledby="books-heading"
      className="border-y border-grey-light bg-linear-to-b from-white via-blue-light/25 to-white px-6 py-[100px] md:px-[80px]"
    >
      <div className="mx-auto max-w-[1240px]">
        <motion.p {...fadeUp} className="mb-[18px] flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-blue-mid uppercase">
          <span className="h-[2px] w-7 rounded-sm bg-blue-mid" aria-hidden />
          Bookshelf
        </motion.p>
        <motion.h2 {...fadeUp} id="books-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-tight">
          Books made for Trayaksh
        </motion.h2>
        <motion.p {...fadeUp} className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-grey-mid">
          {total} picture books, colouring books and printables for babies and toddlers, created by his dad,
          Dr Gnaneshwer Jadav. Printables download instantly after secure checkout; paperbacks and Kindle editions are on their way to Amazon.
        </motion.p>

        {!q && <BundleSection />}

        {/* Controls */}
        <div className="mt-14 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {[{ id: 'all' as const, name: 'All' }, ...CATEGORIES].map((c) => {
              const count = c.id === 'all' ? total : PRODUCTS.filter((p) => p.category === c.id).length;
              const on = active === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(c.id)}
                  className={`rounded-full border px-4 py-2 text-[12px] font-medium transition-colors ${
                    on
                      ? 'border-blue-deep bg-blue-deep text-white'
                      : 'border-grey-light bg-white text-grey-mid hover:border-blue-border hover:text-blue-deep'
                  }`}
                >
                  {c.name} <span className={on ? 'text-white/70' : 'text-grey-mid/70'}>{count}</span>
                </button>
              );
            })}
          </div>
          <label className="relative block w-full lg:w-72">
            <span className="sr-only">Search books</span>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-grey-mid" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: potty, dinosaur, Diwali…"
              className="w-full rounded-full border border-grey-light bg-white py-2.5 pr-4 pl-10 text-[13px] placeholder:text-grey-mid/70 focus:border-blue-border"
            />
          </label>
        </div>

        {/* Groups */}
        <div className="mt-12 flex flex-col gap-16">
          {groups.length === 0 && (
            <p className="rounded-xl border border-dashed border-grey-light p-10 text-center text-[14px] text-grey-mid">
              No books match “{query}”. Try another word.
            </p>
          )}
          {groups.map((g) => {
            const showAll = expanded[g.id] || active !== 'all' || q.length > 0;
            const items = showAll ? g.items : g.items.slice(0, PREVIEW_COUNT);
            return (
              <div key={g.id} aria-labelledby={`cat-${g.id}`}>
                <div className="flex flex-col gap-1 border-b border-grey-light pb-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h3 id={`cat-${g.id}`} className="flex items-center gap-2 font-serif text-[22px] font-bold text-blue-deep">
                      <BookOpen className="size-5 text-teal" aria-hidden />
                      {g.name}
                      <span className="font-sans text-[13px] font-normal text-grey-mid">({g.items.length})</span>
                    </h3>
                    <p className="mt-1 max-w-[680px] text-[13px] leading-relaxed text-grey-mid">{g.description}</p>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                  <AnimatePresence mode="popLayout">
                    {items.map((p) => (
                      <motion.div
                        key={p.id}
                        layout={!reduced}
                        initial={{ opacity: 0, y: reduced ? 0 : 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduced ? 0.01 : 0.3 }}
                      >
                        <ProductCard p={p} onOpen={setOpen} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                {!showAll && g.items.length > PREVIEW_COUNT && (
                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setExpanded((e) => ({ ...e, [g.id]: true }))}
                      className="inline-flex items-center gap-2 rounded-[4px] border border-blue-border bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-blue-deep uppercase transition-colors hover:bg-blue-light"
                    >
                      Show all {g.items.length}
                      <ChevronDown className="size-3.5" aria-hidden />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>{open && <ProductDialog p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
