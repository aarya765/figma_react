import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    icon: '🤝',
    title: 'Collaborative & Partnership',
    desc: 'We embed with your team, aligning deeply with your goals to co-create solutions that genuinely reflect your vision and values.',
    tag: 'Strategy',
    color: '#F8F5FF',
    accent: 'var(--purple)',
    lines: ['Brand Strategy', 'Market Research', 'Growth Planning'],
  },
  {
    icon: '💬',
    title: 'We Talk About Our Weight',
    desc: 'Transparent communication, honest timelines, and realistic expectations — we show up fully and tell it like it is.',
    tag: 'Process',
    color: '#FFF5F8',
    accent: 'var(--pink)',
    lines: ['Weekly Sync', 'Honest Scoping', 'Clear Milestones'],
  },
  {
    icon: '🔒',
    title: 'Building Digital Confidence',
    desc: 'Secure, scalable, and trustworthy products that users love. We design for confidence — yours and your customers\'.',
    tag: 'Delivery',
    color: '#F0FFF0',
    accent: '#2D7A2D',
    lines: ['Security Audits', 'Performance', 'Accessibility'],
  },
];

const extraServices = [
  { icon: '🎨', title: 'UI/UX Design', desc: 'Interfaces that delight' },
  { icon: '⚡', title: 'Web Development', desc: 'Fast, modern apps' },
  { icon: '📱', title: 'Mobile Apps', desc: 'iOS & Android native' },
  { icon: '📈', title: 'Growth Strategy', desc: 'Data-driven scaling' },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" ref={ref} style={{
      padding: 'clamp(60px, 10vw, 120px) 5%',
      background: '#F9F9FB',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute', top: '40px', right: '5%',
          width: 80, height: 80, opacity: 0.06,
          background: 'conic-gradient(var(--purple), var(--green), var(--pink), var(--purple))',
          borderRadius: '50%',
        }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 6vw, 70px)' }}
        >
          <p style={{
            color: 'var(--purple)', fontWeight: 600, fontSize: '0.85rem',
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px',
          }}>Our Expertise</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
            fontWeight: 900, color: 'var(--text)',
            lineHeight: 1.15, marginBottom: '16px',
          }}>
            What we can{' '}
            <span style={{ color: 'var(--purple)' }}>offer you!</span>
          </h2>
          <p style={{
            color: 'var(--gray)', maxWidth: '500px', margin: '0 auto',
            lineHeight: 1.7, fontSize: '1rem',
          }}>
            Three pillars that define how we work, what we deliver, and why our clients keep coming back.
          </p>
        </motion.div>

        {/* Main service cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px', marginBottom: '40px',
        }}>
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, boxShadow: `0 20px 50px rgba(0,0,0,0.1)` }}
              style={{
                background: '#fff', borderRadius: '24px',
                padding: '32px', position: 'relative', overflow: 'hidden',
                border: '1px solid rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
            >
              {/* Colored top strip */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
                background: s.accent,
              }} />

              {/* Tag */}
              <span style={{
                display: 'inline-block',
                background: s.color, color: s.accent,
                borderRadius: '100px', padding: '4px 14px',
                fontSize: '0.75rem', fontWeight: 600,
                marginBottom: '20px',
              }}>{s.tag}</span>

              {/* Icon */}
              <div style={{
                fontSize: '2.2rem', marginBottom: '16px',
                width: 56, height: 56, borderRadius: '16px',
                background: s.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{s.icon}</div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem', fontWeight: 700,
                color: 'var(--text)', marginBottom: '12px', lineHeight: 1.3,
              }}>{s.title}</h3>

              <p style={{
                color: 'var(--gray)', lineHeight: 1.7, fontSize: '0.9rem',
                marginBottom: '24px',
              }}>{s.desc}</p>

              {/* Feature lines */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {s.lines.map((line, j) => (
                  <div key={j} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    fontSize: '0.82rem', color: 'var(--gray)',
                  }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: s.accent, flexShrink: 0 }} />
                    {line}
                    <div style={{ flex: 1, height: 1, background: 'rgba(0,0,0,0.07)', marginLeft: '4px' }} />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra mini service pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center',
          }}
        >
          {extraServices.map((e, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, background: 'var(--text)', color: '#fff' }}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '14px 24px', borderRadius: '100px',
                background: '#fff', border: '1px solid rgba(0,0,0,0.1)',
                cursor: 'pointer', transition: 'all 0.25s',
              }}
            >
              <span style={{ fontSize: '1.1rem' }}>{e.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'inherit' }}>{e.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray)' }}>{e.desc}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
