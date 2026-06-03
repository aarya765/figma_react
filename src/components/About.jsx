import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { value: '8+', label: 'Years Experience' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '40+', label: 'Team Members' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} style={{
      padding: 'clamp(60px, 10vw, 120px) 5%',
      background: '#fff',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative pink blob */}
      <div style={{
        position: 'absolute', top: '-60px', right: '-60px',
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(255,107,157,0.12) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />

      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center',
      }}>
        {/* Left: text */}
        <div>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{
              color: 'var(--purple)', fontWeight: 600, fontSize: '0.85rem',
              letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px',
            }}
          >Who We Are</motion.p>

          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 900, lineHeight: 1.15,
              color: 'var(--text)', marginBottom: '24px',
            }}
          >
            Tomorrow should be{' '}
            <span style={{
              color: 'var(--green)',
              background: '#0A0A0A', padding: '2px 12px',
              borderRadius: '6px', display: 'inline-block',
            }}>better</span>
            {' '}than today
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              color: 'var(--gray)', lineHeight: 1.8,
              fontSize: '1rem', marginBottom: '32px', maxWidth: 460,
            }}
          >
            We're a collective of passionate designers, engineers, and strategists who believe great digital experiences can change the world. We don't just build products — we build futures.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              color: 'var(--gray)', lineHeight: 1.8,
              fontSize: '1rem', marginBottom: '40px', maxWidth: 460,
            }}
          >
            From startups to Fortune 500s, we partner with companies that dare to think differently and act boldly.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05, background: '#0A0A0A', color: 'var(--green)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'var(--text)', color: '#fff',
              padding: '14px 32px', borderRadius: '100px',
              fontWeight: 600, fontSize: '0.9rem',
              transition: 'all 0.25s',
            }}
          >Learn More About Us</motion.button>
        </div>

        {/* Right: visual card + stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Image placeholder card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              borderRadius: '20px', overflow: 'hidden', position: 'relative',
              height: '260px',
              background: 'linear-gradient(135deg, #1A0A2E 0%, #0A1A0A 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            {/* Abstract team graphic */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', padding: '24px' }}>
              {['🎨','💻','📊','🚀','✨','🌍'].map((e, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
                  style={{
                    width: 64, height: 64, borderRadius: '16px',
                    background: 'rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.8rem',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >{e}</motion.div>
              ))}
            </div>
            {/* See how we help overlay */}
            <div style={{
              position: 'absolute', bottom: '20px', right: '20px',
              background: 'var(--green)', borderRadius: '12px',
              padding: '12px 18px',
            }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0A0A0A' }}>See how we can</div>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0A0A0A' }}>help you progress</div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(0,0,0,0.5)', marginTop: '4px' }}>Building digital confidence →</div>
            </div>
          </motion.div>

          {/* Stats grid */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '16px',
          }}>
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(162,89,255,0.12)' }}
                style={{
                  padding: '20px', borderRadius: '16px',
                  background: i % 2 === 0 ? '#F8F5FF' : '#F0FFF0',
                  transition: 'all 0.25s',
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem', fontWeight: 900,
                  color: i % 2 === 0 ? 'var(--purple)' : '#2D7A2D',
                }}>{s.value}</div>
                <div style={{ color: 'var(--gray)', fontSize: '0.8rem', marginTop: '4px' }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
