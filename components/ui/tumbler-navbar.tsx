'use client';

import { useEffect, useState } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function TumblerNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Shop', 'Collections', 'About', 'Journal'];

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-stone-950/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="/" className="font-heading text-2xl font-bold tracking-[0.3em] text-white cursor-pointer">
              VSSL
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-10">
              {links.map(link => (
                <a
                  key={link}
                  href="#"
                  className="font-body text-xs tracking-[0.2em] uppercase text-stone-400 hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-5">
              <button className="text-stone-400 hover:text-white transition-colors duration-200 cursor-pointer" aria-label="Search">
                <Search size={18} />
              </button>
              <button className="relative text-stone-400 hover:text-white transition-colors duration-200 cursor-pointer" aria-label="Cart">
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-amber-600 rounded-full text-[9px] text-white flex items-center justify-center font-medium">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                className="lg:hidden text-stone-400 hover:text-white transition-colors duration-200 cursor-pointer"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-stone-950/95 backdrop-blur-md flex flex-col"
          >
            <div className="flex items-center justify-between h-16 px-6">
              <span className="font-heading text-2xl font-bold tracking-[0.3em] text-white">VSSL</span>
              <button onClick={() => setMenuOpen(false)} className="text-stone-400 hover:text-white cursor-pointer" aria-label="Close menu">
                <X size={22} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-10">
              {links.map((link, i) => (
                <motion.a
                  key={link}
                  href="#"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-heading text-3xl font-medium tracking-wider text-white hover:text-amber-400 transition-colors cursor-pointer"
                  onClick={() => setMenuOpen(false)}
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
