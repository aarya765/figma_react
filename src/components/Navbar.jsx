import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = ['Home', 'About', 'Services', 'Testimonials', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 5%',
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
        transition: 'all 0.3s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '72px',
      }}
    >
      {/* Logo */}
      <motion.div whileHover={{ scale: 1.05 }} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--purple), var(--green))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18,
        }}>✦</div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text)' }}>
          The Thinkers
        </span>
      </motion.div>

      {/* Desktop Links */}
      <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }} className="desktop-nav">
        {navLinks.map((link, i) => (
          <motion.a
            key={link} href={`#${link.toLowerCase()}`}
            whileHover={{ color: 'var(--purple)' }}
            style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--gray)', transition: 'color 0.2s' }}
          >{link}</motion.a>
        ))}
        <motion.button
          whileHover={{ scale: 1.05, background: 'var(--text)' }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: 'var(--purple)', color: '#fff',
            padding: '10px 24px', borderRadius: '100px',
            fontSize: '0.875rem', fontWeight: 600,
            transition: 'background 0.2s',
          }}
        >Get Started</motion.button>
      </div>

      {/* Mobile Hamburger */}
      <button onClick={() => setOpen(!open)} style={{ display: 'none', color: 'var(--text)' }} className="mobile-menu-btn">
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'absolute', top: '72px', left: 0, right: 0,
              background: '#fff', padding: '24px 5%',
              boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
              display: 'flex', flexDirection: 'column', gap: '20px',
            }}
          >
            {navLinks.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text)' }}
              >{link}</a>
            ))}
            <button style={{
              background: 'var(--purple)', color: '#fff',
              padding: '12px', borderRadius: '100px', fontWeight: 600,
            }}>Get Started</button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
}
