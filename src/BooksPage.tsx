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
