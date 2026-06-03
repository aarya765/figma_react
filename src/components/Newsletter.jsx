import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function Newsletter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email.includes('@')) setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} style={{
      padding: 'clamp(60px, 10vw, 100px) 5%',
      background: 'var(--green)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative shapes */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', top: '-40px', right: '5%',
          width: 120, height: 120, opacity: 0.15,
          border: '3px solid #0A0A0A', borderRadius: '50%',
        }}
      />
      <div style={{
        position: 'absolute', bottom: '-30px', left: '3%',
        width: 0, height: 0,
        borderLeft: '40px solid transparent',
        borderRight: '40px solid transparent',
        borderTop: '70px solid rgba(0,0,0,0.08)',
      }} />
      <div style={{
        position: 'absolute', top: '30%', right: '2%',
        width: 24, height: 24,
        background: 'rgba(0,0,0,0.15)',
        borderRadius: '50%',
      }} />

      <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative', textAlign: 'center' }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{
            fontWeight: 600, fontSize: '0.85rem',
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'rgba(0,0,0,0.5)', marginBottom: '16px',
          }}
        >Stay in the Loop</motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 900, lineHeight: 1.1,
            color: '#0A0A0A', marginBottom: '20px',
          }}
        >
          Subscribe to
          <br />our newsletter
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            color: 'rgba(0,0,0,0.55)', fontSize: '1rem',
            lineHeight: 1.7, marginBottom: '40px',
          }}
        >
          Get weekly insights on design, technology, and building products people love. No spam — just good ideas.
        </motion.p>

        {/* Email input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            display: 'flex', gap: '0',
            background: '#fff', borderRadius: '100px',
            padding: '6px 6px 6px 24px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
            maxWidth: '520px', margin: '0 auto',
            flexWrap: 'wrap',
          }}
        >
          {submitted ? (
            <div style={{
              flex: 1, padding: '12px', color: '#2D7A2D',
              fontWeight: 600, fontSize: '0.95rem', textAlign: 'center',
            }}>🎉 You're subscribed! Thanks for joining.</div>
          ) : (
            <>
              <input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                style={{
                  flex: 1, border: 'none', outline: 'none',
                  fontSize: '0.9rem', color: 'var(--text)',
                  background: 'transparent', minWidth: '180px',
                  padding: '10px 0',
                  fontFamily: 'var(--font-body)',
                }}
              />
              <motion.button
                whileHover={{ scale: 1.05, background: '#0A0A0A' }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                style={{
                  background: 'var(--text)', color: 'var(--green)',
                  padding: '14px 28px', borderRadius: '100px',
                  fontWeight: 700, fontSize: '0.9rem',
                  transition: 'all 0.2s', whiteSpace: 'nowrap',
                  fontFamily: 'var(--font-body)',
                }}
              >Subscribe →</motion.button>
            </>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          style={{ color: 'rgba(0,0,0,0.4)', fontSize: '0.8rem', marginTop: '16px' }}
        >
          Join 2,000+ subscribers · Unsubscribe anytime
        </motion.p>
      </div>
    </section>
  );
}
