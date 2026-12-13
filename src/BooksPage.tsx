import { Mail } from 'lucide-react';
import Bookshelf from './Bookshelf';

const CONTACT = 'trayakshsinghjadav@gmail.com';

export default function BooksPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-black">
      <a href="#books" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
        Skip to books
      </a>
      <header className="sticky top-0 z-40 border-b border-grey-light bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-4 md:px-[80px]" aria-label="Main">
          <a href="/" className="font-serif text-[18px] font-bold">
            Trayaksh Singh
          </a>
          <ul className="flex items-center gap-6 text-[12px] font-medium tracking-[0.16em] text-grey-mid uppercase">
            <li>
              <a href="/" className="hover:text-black">Portfolio</a>
            </li>
            <li>
              <a href="/books" aria-current="page" className="text-black">Books</a>
            </li>
          </ul>
        </nav>
      </header>


      <Bookshelf />

      <section id="how-it-works" aria-labelledby="how-heading" className="px-6 py-16 md:px-[80px]">
        <div className="mx-auto max-w-[1240px]">
          <h2 id="how-heading" className="font-serif text-[26px] font-bold text-blue-deep">How buying works</h2>
          <div className="mt-6 grid gap-6 text-[14px] leading-relaxed text-grey-mid md:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="mb-1 font-sans text-[13px] font-bold tracking-[0.08em] text-black uppercase">What you get</h3>
              <p>Every book is a PDF you download and print at home. There are no physical copies and nothing is posted. Most books come in A4 and US Letter; a few are US Letter only and print on A4 with <em>Fit to page</em>.</p>
            </div>
            <div>
              <h3 className="mb-1 font-sans text-[13px] font-bold tracking-[0.08em] text-black uppercase">Paying</h3>
              <p>Checkout is handled securely by Stripe. We never see your card details. Prices are in pounds and include VAT where it applies. Stripe emails you a receipt.</p>
            </div>
            <div>
              <h3 className="mb-1 font-sans text-[13px] font-bold tracking-[0.08em] text-black uppercase">Downloading</h3>
              <p>After paying you go straight to your download page. Bookmark it: the link keeps working. Sets come as one ZIP file, or you can download books one at a time.</p>
            </div>
            <div>
              <h3 className="mb-1 font-sans text-[13px] font-bold tracking-[0.08em] text-black uppercase">Problems and refunds</h3>
              <p>
                Lost your link, or a file won’t open? Email{' '}
                <a href={`mailto:${CONTACT}`} className="text-blue-deep underline">{CONTACT}</a> with your Stripe receipt and we’ll sort it out. If a file is faulty and we can’t fix it, we’ll refund you.
                Files are for your own family’s use; please don’t share or resell them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black px-6 py-12 md:px-[80px]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 text-white/70 md:flex-row md:items-center md:justify-between">
          <p className="font-serif text-white">Trayaksh Singh Books</p>
          <a href={`mailto:${CONTACT}`} className="inline-flex items-center gap-2 text-sm hover:text-white">
            <Mail className="size-4" aria-hidden />
            {CONTACT}
          </a>
        </div>
        <p className="mx-auto mt-8 max-w-[1240px] border-t border-white/10 pt-6 text-[11px] tracking-[0.16em] text-white/45 uppercase">
          Printables for personal use only · Secure checkout by Stripe · © 2026 Dr Gnaneshwer Jadav
        </p>
      </footer>
    </div>
  );
}
