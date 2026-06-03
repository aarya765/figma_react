import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const testimonials = [
  {
    name: 'Mannat Rawat',
    role: 'Founder, NovaTech',
    avatar: 'M',
    avatarBg: '#A259FF',
    quote: "Working with The Thinkers completely transformed how we think about our digital presence. They didn't just build a product — they helped us define our vision. Absolutely extraordinary team.",
    stars: 5,
  },
  {
    name: 'Utkarsh Thapliyal',
    role: 'CTO, BuildScale',
    avatar: 'U',
    avatarBg: '#7BF179',
    quote: "Their technical depth is matched only by their design sensibility. We shipped in half the time we expected, and the quality exceeded every benchmark we'd set. Game-changing collaboration.",
    stars: 5,
  },
  {
    name: 'Shruti Sinha',
    role: 'Product Lead, Flowify',
    avatar: 'S',
    avatarBg: '#FF6B9D',
    quote: "I've worked with a dozen agencies over my career. None come close to The Thinkers in terms of communication, creativity, and execution. They're genuinely invested in your success.",
    stars: 5,
  },
  {
    name: 'Shoury Verma',
    role: 'CEO, Launchpad',
    avatar: 'S',
    avatarBg: '#FFB347',
    quote: "We went from idea to live product in 8 weeks. The Thinkers were with us every step — proactive, brilliant, and incredibly reliable. Our users absolutely love what we built together.",
    stars: 5,
  },
];

function StarRating({ count }) {
  return (
    <div style={{ display: 'flex', gap: '3px' }}>
      {Array(count).fill(0).map((_, i) => (
        <span key={i} style={{ color: '#FFB347', fontSize: '1rem' }}>★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" ref={ref} style={{
      padding: 'clamp(60px, 10vw, 120px) 5%',
      background: 'linear-gradient(160deg, #0A0A0A 0%, #1A0A2E 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 400,
        background: 'radial-gradient(ellipse, rgba(162,89,255,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 6vw, 70px)' }}
        >
          <p style={{
            color: 'var(--green)', fontWeight: 600, fontSize: '0.85rem',
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px',
          }}>Social Proof</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
            fontWeight: 900, color: '#fff', lineHeight: 1.15,
          }}>
            What our customers{' '}
            <br />
            <span style={{ color: 'var(--green)' }}>say About Us</span>
          </h2>
        </motion.div>

        {/* Featured testimonial */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '24px', padding: 'clamp(32px, 5vw, 56px)',
            marginBottom: '32px', backdropFilter: 'blur(8px)',
            position: 'relative', overflow: 'hidden',
          }}
        >
          {/* Quote mark */}
          <div style={{
            position: 'absolute', top: '20px', right: '30px',
            fontFamily: 'var(--font-display)',
            fontSize: '8rem', color: 'rgba(255,255,255,0.04)',
            lineHeight: 1, fontWeight: 900, pointerEvents: 'none',
          }}>"</div>

          <StarRating count={testimonials[active].stars} />

          <p style={{
            color: 'rgba(255,255,255,0.85)', fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            lineHeight: 1.75, fontStyle: 'italic',
            margin: '24px 0 32px', maxWidth: '720px',
          }}>
            "{testimonials[active].quote}"
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              background: testimonials[active].avatarBg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '1.1rem', color: '#0A0A0A',
              flexShrink: 0,
            }}>{testimonials[active].avatar}</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>
                {testimonials[active].name}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem' }}>
                {testimonials[active].role}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial selector cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
        }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.02 }}
              style={{
                padding: '20px', borderRadius: '16px', cursor: 'pointer',
                background: active === i ? 'rgba(123,241,121,0.1)' : 'rgba(255,255,255,0.04)',
                border: active === i ? '1px solid var(--green)' : '1px solid rgba(255,255,255,0.08)',
                transition: 'all 0.25s',
                display: 'flex', alignItems: 'center', gap: '12px',
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: t.avatarBg, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, color: '#0A0A0A',
              }}>{t.avatar}</div>
              <div>
                <div style={{
                  color: active === i ? 'var(--green)' : '#fff',
                  fontWeight: 600, fontSize: '0.9rem',
                }}>{t.name}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
