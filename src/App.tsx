import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ArrowRight, 
  MapPin, 
  Mail, 
  Phone, 
  Smile, 
  Star, 
  Camera, 
  Home, 
  Leaf, 
  BookOpen, 
  Milk, 
  Lightbulb,
  CheckCircle2,
  Instagram,
  Youtube
} from 'lucide-react';

// Animation variants
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" as const }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const navAnimation = {
  initial: { y: -100 },
  animate: { y: 0 },
  transition: { duration: 0.5, delay: 1.8 }
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [navShrunken, setNavShrunken] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    const handleScroll = () => {
      setNavShrunken(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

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

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div 
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center gap-6"
          >
            <div className="font-serif text-3xl font-bold tracking-tight">
              Trayaksh <span className="text-blue-mid">Singh</span>
            </div>
            <div className="w-[200px] h-[2px] bg-grey-light rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
                className="h-full bg-linear-to-r from-blue-mid to-green-mid"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`min-h-screen bg-white transition-opacity duration-700 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {/* Navigation */}
        <motion.nav 
          variants={navAnimation}
          initial="initial"
          animate="animate"
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex items-center justify-between px-6 md:px-[60px] bg-white/92 backdrop-blur-xl border-b border-grey-light ${
            navShrunken ? 'h-14 shadow-md' : 'h-[68px]'
          }`}
        >
          <a href="#home" className="font-serif text-[18px] font-bold flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-linear-to-br from-blue-mid to-green-mid" />
            Trayaksh Singh
          </a>
          
          <ul className="hidden md:flex gap-9">
            {['About', 'Portfolio', 'Profile', 'Contact'].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item.toLowerCase()}`}
                  className="text-[12px] font-medium tracking-[0.16em] uppercase text-grey-mid hover:text-black transition-colors relative group py-2"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-blue-mid transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </a>
              </li>
            ))}
          </ul>

          <a 
            href="#contact" 
            className="hidden md:block px-[26px] py-2.5 bg-blue-deep text-white text-[12px] font-medium tracking-[0.14em] uppercase rounded-[4px] hover:bg-blue-mid hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(14,77,122,0.25)] transition-all"
          >
            Book a Shoot
          </a>
        </motion.nav>

        {/* Hero */}
        <section id="home" className="min-h-screen pt-[68px] grid grid-cols-1 md:grid-cols-[55%_45%] relative overflow-hidden">
          <div className="flex flex-col justify-center px-8 md:pl-[80px] md:pr-[60px] py-20">
            <motion.div 
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.6 }}
              className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-blue-mid mb-7"
            >
              <span className="w-9 h-[1.5px] bg-blue-mid" />
              Baby Model · London, UK
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.15, duration: 0.6 }}
              className="font-serif text-[clamp(46px,5.2vw,72px)] font-bold leading-[1.08] mb-2"
            >
              Meet<br />
              <span className="block bg-linear-to-br from-blue-deep to-green-deep bg-clip-text text-transparent">
                Trayaksh Singh
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.3, duration: 0.6 }}
              className="font-cormorant italic text-[22px] text-teal font-light mb-9"
            >
              7 Months · Naturally Camera-Ready
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.45, duration: 0.6 }}
              className="text-[15px] leading-[1.85] text-grey-mid font-light max-w-[440px] mb-12"
            >
              Bright eyes, a captivating presence, and an innate ease in front of the lens — Trayaksh is available for commercial, editorial, and brand campaigns. Professionally represented by his family.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 0.6 }}
              className="flex items-center gap-5 flex-wrap"
            >
              <a href="#portfolio" className="inline-flex items-center gap-2.5 px-8 py-[15px] bg-blue-deep text-white text-[12px] font-semibold tracking-[0.18em] uppercase rounded-[4px] hover:bg-blue-mid hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(14,77,122,0.28)] transition-all">
                View Portfolio
                <ArrowRight className="w-[14px] h-[14px]" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-8 py-[15px] border-[1.5px] border-grey-light text-[12px] font-medium tracking-[0.16em] uppercase rounded-[4px] hover:border-blue-border hover:bg-blue-light hover:text-blue-deep transition-all">
                Book Now
              </a>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="relative bg-off-white border-l border-grey-light hidden md:block"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center p-10 pb-[100px]">
              <div className="w-full max-w-[340px] aspect-[3/4] border-2 border-blue-border bg-blue-light rounded-lg relative overflow-hidden shadow-lg group hover:scale-[0.99] transition-all">
                <img
                  src="/images/trayaksh-hero.jpeg"
                  alt="Trayaksh Singh - Baby Model"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: 'center 42%' }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/18 via-transparent to-white/8 opacity-70" />
                {/* Corners */}
                <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-blue-mid" />
                <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-blue-mid" />
                <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-blue-mid" />
                <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-blue-mid" />
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-white/95 border-t border-grey-light p-5 flex justify-around items-center">
              {[
                { val: '7', label: 'Months Old' },
                { val: 'UK', label: 'Based in London' },
                { val: '✓', label: 'Available Now' }
              ].map((item, i) => (
                <React.Fragment key={i}>
                  <div className="text-center">
                    <div className="font-serif text-[26px] font-bold text-blue-deep leading-none">{item.val}</div>
                    <div className="text-[9px] font-semibold tracking-[0.22em] uppercase text-grey-mid mt-1">{item.label}</div>
                  </div>
                  {i < 2 && <div className="w-px h-10 bg-grey-light" />}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </section>

        {/* About */}
        <section id="about" className="py-[100px] px-6 md:px-[80px]">
          <div className="max-w-[1240px] mx-auto">
            <motion.div {...fadeUp} className="flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase text-blue-mid mb-[18px]">
              <span className="w-7 h-[2px] bg-blue-mid rounded-sm" />
              About Trayaksh
            </motion.div>
            
            <motion.h2 {...fadeUp} className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-[1.18] mb-4">
              The Story Behind<br />the <span className="font-light italic text-teal">Smile</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start mt-15">
              <div className="space-y-5">
                {[
                  "At just 7 months old, Trayaksh Singh has already demonstrated a remarkable natural expressiveness and calm — qualities that make him an ideal candidate for baby and toddler modelling campaigns across the UK and beyond.",
                  "With expressive eyes and an infectious smile, Trayaksh is well-suited for baby apparel, lifestyle brands, parenting publications, and family-oriented commercial campaigns.",
                  "Professionally represented by his family, all shoots are managed with child safety and wellbeing as the top priority. Scheduling is flexible, and we are open to discussing short sessions, travel, and creative briefs."
                ].map((text, i) => (
                  <motion.p key={i} {...fadeUp} className="text-[15px] leading-[1.9] text-grey-mid font-light">
                    {text}
                  </motion.p>
                ))}

                <div className="grid grid-cols-2 gap-3 mt-9">
                  {[
                    { key: 'Full Name', val: 'Trayaksh Singh', color: 'blue' },
                    { key: 'Age', val: '7 Months', color: 'green' },
                    { key: 'Location', val: 'London, UK', color: 'green' },
                    { key: 'Availability', val: 'Immediate', color: 'blue' }
                  ].map((card, i) => (
                    <motion.div 
                      key={i} 
                      {...fadeUp}
                      className={`p-[18px_20px] rounded-[4px] border transition-all hover:-translate-y-[3px] hover:shadow-sm ${
                        card.color === 'blue' ? 'bg-blue-box border-blue-border' : 'bg-green-box border-green-border'
                      }`}
                    >
                      <div className="text-[9px] font-bold tracking-[0.22em] uppercase text-grey-mid mb-1.5">{card.key}</div>
                      <div className="font-serif text-[17px] font-bold">{card.val}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="grid grid-cols-2 gap-3"
              >
                <div className="col-span-2 h-[280px] rounded-lg overflow-hidden cursor-pointer bg-blue-box hover:scale-[0.985] hover:shadow-md transition-all flex flex-col items-center justify-center gap-2.5">
                  <span className="text-[40px] opacity-30">📸</span>
                  <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-grey-mid opacity-80">Primary Photo</span>
                </div>
                <div className="h-[160px] rounded-lg overflow-hidden cursor-pointer bg-green-box hover:scale-[0.985] hover:shadow-md transition-all flex flex-col items-center justify-center gap-2.5">
                  <span className="text-[40px] opacity-30">😊</span>
                  <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-grey-mid opacity-80">Candid Shot</span>
                </div>
                <div className="h-[160px] rounded-lg overflow-hidden cursor-pointer bg-teal-light hover:scale-[0.985] hover:shadow-md transition-all flex flex-col items-center justify-center gap-2.5">
                  <span className="text-[40px] opacity-30">🌟</span>
                  <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-grey-mid opacity-80">Studio Shot</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Band */}
        <section className="bg-blue-deep px-8 md:px-[80px]">
          <div className="max-w-[1240px] mx-auto grid grid-cols-2 md:grid-cols-4 border-l border-white/8">
            {[
              { val: '7', unit: 'mo', label: 'Current Age' },
              { val: '6–9', unit: 'mo', label: 'Clothing Size' },
              { val: 'UK 1–2', unit: '', label: 'Shoe Size' },
              { val: '100', unit: '%', label: 'Adorable' }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                {...fadeUp}
                className="p-12 border-r border-white/8 text-center relative group hover:bg-white/5 transition-colors"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r from-blue-mid to-green-mid transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400" />
                <div className="font-serif text-[44px] font-bold text-white leading-none mb-2.5">
                  {stat.val} {stat.unit && <span className="text-[18px] font-normal opacity-60">{stat.unit}</span>}
                </div>
                <div className="text-[10px] font-semibold tracking-[0.22em] uppercase text-white/45">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="bg-off-white py-[100px] px-6 md:px-[80px]">
          <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <motion.div {...fadeUp}>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase text-blue-mid mb-[18px]">
                <span className="w-7 h-[2px] bg-blue-mid rounded-sm" />
                Portfolio
              </div>
              <h2 className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-[1.18]">Gallery & <span className="italic font-light text-teal">Work</span></h2>
            </motion.div>
            <motion.p {...fadeUp} className="text-[13px] text-grey-mid font-light max-w-[300px] md:text-right leading-[1.7]">
              Add Trayaksh's best photos to each slot below. Hover to see campaign details.
            </motion.p>
          </div>

          <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { cat: 'Apparel & Fashion', title: 'Baby Clothing Campaign', icon: '👕', colors: 'from-blue-box to-[#c5dff5]' },
              { cat: 'Lifestyle', title: 'Home & Family Living', icon: '🏠', colors: 'from-green-box to-[#b8e8d2]' },
              { cat: 'Outdoor', title: 'Natural & Garden Series', icon: '🌿', colors: 'from-teal-light to-[#c0e8f0]' },
              { cat: 'Editorial', title: 'Magazine & Print', icon: '📖', colors: 'from-[#d5e8f7] to-blue-light' },
              { cat: 'Product', title: 'Brand & Product Shoot', icon: '🍼', colors: 'from-[#c8f0e0] to-green-light' },
              { cat: 'Studio Portrait', title: 'Professional Studio Session', icon: '💡', colors: 'from-[#c5edf5] to-teal-light' }
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="rounded-md overflow-hidden relative cursor-pointer aspect-[3/4] border border-grey-light group hover:-translate-y-2 hover:shadow-lg hover:border-transparent transition-all duration-350"
              >
                <div className={`absolute inset-0 flex items-center justify-center bg-linear-to-br ${card.colors} group-hover:scale-105 transition-transform duration-500`}>
                  <span className="text-[64px] opacity-18">{card.icon}</span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/6 transition-colors" />
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="text-[9px] font-semibold tracking-[0.2em] uppercase text-white/25 mt-15 opacity-0 group-hover:opacity-100 transition-opacity">Add Photo</span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/88 to-transparent p-6 pt-12 transform group-hover:translate-y-0 transition-transform">
                  <div className="text-[9px] font-bold tracking-[0.24em] uppercase text-green-mid mb-1.5">{card.cat}</div>
                  <div className="font-serif text-[17px] font-bold text-white">{card.title}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Profile */}
        <section id="profile" className="py-[100px] px-6 md:px-[80px]">
          <div className="max-w-[1240px] mx-auto">
            <motion.div {...fadeUp} className="flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase text-blue-mid mb-[18px]">
              <span className="w-7 h-[2px] bg-blue-mid rounded-sm" />
              Model Profile
            </motion.div>
            <motion.h2 {...fadeUp} className="font-serif text-[clamp(28px,3.5vw,46px)] font-bold leading-[1.18] mb-4">
              Vital Statistics & <span className="italic font-light text-teal">Specialties</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 items-start mt-15">
              <motion.div 
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="border border-grey-light rounded-md overflow-hidden"
              >
                {[
                  { k: 'Full Name', v: 'Trayaksh Singh' },
                  { k: 'Date of Birth', v: '24 / 09 / 2025' },
                  { k: 'Age', v: '7 Months' },
                  { k: 'Height', v: '25.7 cm' },
                  { k: 'Weight', v: '7.7 kg' },
                  { k: 'Eye Colour', v: 'Brown', dot: 'blue' },
                  { k: 'Hair', v: 'Brown/Black', dot: 'green' },
                  { k: 'Clothing', v: '6–9 Months' },
                  { k: 'Shoe Size', v: 'UK 1–2' },
                  { k: 'Location', v: 'London, United Kingdom' },
                  { k: 'Travel', v: 'UK-wide · Europe' }
                ].map((row, i) => (
                  <div key={i} className="grid grid-cols-[44%_56%] border-b border-grey-light last:border-b-0 hover:bg-blue-light transition-colors">
                    <div className="p-[18px_24px] text-[11px] font-bold tracking-[0.16em] uppercase text-grey-mid bg-grey-xlight border-r border-grey-light flex items-center">{row.k}</div>
                    <div className="p-[18px_24px] text-[15px] font-medium text-black flex items-center">
                      {row.dot && <span className={`w-2.5 h-2.5 rounded-full mr-2 ${row.dot === 'blue' ? 'bg-blue-mid' : 'bg-green-mid'}`} />}
                      {row.v}
                      {row.note && <span className="text-[12px] text-grey-mid ml-2">{row.note}</span>}
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="flex flex-col gap-3"
              >
                {[
                  { icon: '', title: 'Baby Apparel & Fashion', desc: 'Clothing ranges, seasonal collections, and baby fashion editorials for UK and European brands.', color: 'blue' },
                  { icon: '', title: 'Commercial & Digital Campaigns', desc: 'Social media content, digital ads, brand campaigns, and parenting platform features.', color: 'green' },
                  { icon: '', title: 'Editorial & Print', desc: 'Parenting magazine features, catalogue work, and high-quality print editorial shoots.', color: 'teal' },
                  { icon: '', title: 'Product & Lifestyle', desc: 'Baby product demonstrations, lifestyle photography, and family brand stories.', color: 'blue' }
                ].map((spec, i) => (
                  <div 
                    key={i} 
                    className={`p-5 md:p-6 rounded-[4px] flex gap-[14px] border border-transparent transition-all ${
                      spec.color === 'blue' ? 'bg-blue-box border-blue-border' : 
                      spec.color === 'green' ? 'bg-green-box border-green-border' : 
                      'bg-teal-light border-[#94d0dc]'
                    }`}
                  >
                    {spec.icon && <span className="text-[22px] leading-none shrink-0 mt-0.5">{spec.icon}</span>}
                    <div>
                      <div className="text-[13px] font-bold mb-1 tracking-tight">{spec.title}</div>
                      <div className="text-[12px] font-light text-grey-mid leading-relaxed">{spec.desc}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-[100px] px-6 md:px-[80px]">
          <div className="max-w-[1240px] mx-auto border-t border-grey-light pt-20 grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-20 items-start">
            <div className="space-y-7">
              <motion.div {...fadeUp} className="flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase text-blue-mid">
                <span className="w-7 h-[2px] bg-blue-mid rounded-sm" />
                Get in Touch
              </motion.div>
              <motion.h2 {...fadeUp} className="font-serif text-[clamp(30px,3.5vw,46px)] font-bold leading-[1.18]">Book <span className="italic font-light text-teal">Trayaksh</span><br />for Your Campaign</motion.h2>
              <motion.p {...fadeUp} className="text-[16px] leading-[1.8] text-grey-mid font-light max-w-[560px]">
                Interested in working with us? We welcome all professional enquiries from agencies, brands, and photographers.
              </motion.p>

              <div className="flex flex-col gap-4 mt-9">
                {[
                  { label: 'Email', val: 'trayakshsinghjadav@gmail.com', icon: '✉️', href: 'mailto:trayakshsinghjadav@gmail.com', color: 'blue' },
                  { label: 'Phone', val: '07553 886 303', icon: '📞', href: 'tel:07553886303', color: 'green' },
                  { label: 'Location', val: 'London, United Kingdom', icon: '📍', color: 'grey' }
                ].map((item, i) => (
                  <motion.a 
                    key={i} 
                    {...fadeUp}
                    href={item.href}
                    className={`p-5 md:p-6 rounded-[4px] border flex items-center gap-4 transition-all group hover:translate-x-1 hover:shadow-sm ${
                      item.color === 'blue' ? 'bg-blue-box border-blue-border' : 
                      item.color === 'green' ? 'bg-green-box border-green-border' : 
                      'bg-grey-xlight border-grey-light pointer-events-none'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-xl shrink-0 shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-[0.18em] uppercase text-grey-mid mb-1">{item.label}</div>
                      <div className="text-[15px] font-semibold">{item.val}</div>
                    </div>
                  </motion.a>
                ))}
              </div>

              <motion.div {...fadeUp} className="inline-flex items-center gap-2 px-4 py-2 bg-green-box border border-green-border rounded-full text-[11px] font-semibold text-green-deep">
                <div className="w-[7px] h-[7px] rounded-full bg-green-mid animate-pulse" />
                Currently Available for Bookings
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="bg-off-white border border-grey-light rounded-lg p-10"
            >
              <h3 className="font-serif text-[22px] font-bold text-black mb-1.5">Send an Enquiry</h3>
              <p className="text-[13px] text-grey-mid font-light mb-8">We'll respond within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-grey-mid">Your Name</label>
                    <input type="text" required name="name" className="bg-white border-[1.5px] border-grey-light rounded-[4px] p-[12px_16px] text-sm focus:border-blue-mid focus:ring-3 focus:ring-blue-mid/10 outline-none transition-all" placeholder="Sarah Johnson" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-grey-mid">Company / Agency</label>
                    <input type="text" name="company" className="bg-white border-[1.5px] border-grey-light rounded-[4px] p-[12px_16px] text-sm focus:border-blue-mid focus:ring-3 focus:ring-blue-mid/10 outline-none transition-all" placeholder="Brand or Agency Name" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-grey-mid">Email Address</label>
                  <input type="email" required name="email" className="bg-white border-[1.5px] border-grey-light rounded-[4px] p-[12px_16px] text-sm focus:border-blue-mid focus:ring-3 focus:ring-blue-mid/10 outline-none transition-all" placeholder="hello@yourbrand.com" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-grey-mid">Project Type</label>
                  <select name="projectType" className="bg-white border-[1.5px] border-grey-light rounded-[4px] p-[12px_16px] text-sm focus:border-blue-mid focus:ring-3 focus:ring-blue-mid/10 outline-none transition-all appearance-none cursor-pointer">
                    <option value="">Select campaign type…</option>
                    {['Baby Apparel / Fashion', 'Commercial Campaign', 'Editorial / Magazine', 'Product Photography', 'Digital / Social Media', 'Other'].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-grey-mid">Proposed Shoot Date</label>
                  <input type="date" name="shootDate" className="bg-white border-[1.5px] border-grey-light rounded-[4px] p-[12px_16px] text-sm focus:border-blue-mid focus:ring-3 focus:ring-blue-mid/10 outline-none transition-all" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-grey-mid">Message</label>
                  <textarea name="message" rows={4} className="bg-white border-[1.5px] border-grey-light rounded-[4px] p-[12px_16px] text-sm focus:border-blue-mid focus:ring-3 focus:ring-blue-mid/10 outline-none transition-all resize-y min-h-[110px]" placeholder="Brief us on your project, location, session length, and any specific requirements…" />
                </div>
                
                <button 
                  type="submit" 
                  disabled={formStatus === 'success'}
                  className={`w-full py-[15px] text-[12px] font-bold tracking-[0.2em] uppercase rounded-[4px] flex items-center justify-center gap-2.5 transition-all duration-300 ${
                    formStatus === 'success' 
                      ? 'bg-green-mid shadow-none' 
                      : 'bg-blue-deep text-white hover:bg-blue-mid hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(14,77,122,0.28)]'
                  }`}
                >
                  {formStatus === 'success' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      Send Enquiry
                      <ArrowRight className="w-[14px] h-[14px]" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-black py-12 px-8 md:px-[80px] text-center space-y-6">
          <div className="font-serif text-[18px] font-bold text-white">
            Trayaksh Singh
          </div>
          <div className="flex gap-6 justify-center">
            <a href="https://www.instagram.com/trayakshtrio?igsh=MXh1ZHp2aGJtYXFtMQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="https://youtube.com/@trayakshtrio?si=vJICwPkYz99TPNKS" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">
              <Youtube className="w-6 h-6" />
            </a>
            <a href="mailto:trayakshsinghjadav@gmail.com" className="text-white/50 hover:text-white transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>
          <div className="text-[11px] tracking-[0.12em] text-white/30 uppercase">
            © 2026 Trayaksh Singh · Based in London, UK
          </div>
        </footer>
      </div>
    </>
  );
}
