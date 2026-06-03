import { motion } from 'framer-motion';

const avatars = [
  { bg: '#FF6B9D', letter: 'S', top: '58%', left: '2%' },
  { bg: '#A259FF', letter: 'M', top: '72%', left: '12%' },
  { bg: '#7BF179', letter: 'R', top: '55%', left: '22%' },
  { bg: '#FFB347', letter: 'A', top: '70%', left: '32%' },
  { bg: '#4FC3F7', letter: 'K', top: '56%', left: '42%' },
];

const floatAnim = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
  }
};

export default function Hero() {
  return (
    <section id="home" style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #0A0A0A 0%, #1A0A2E 50%, #0A1A0A 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', position: 'relative', overflow: 'hidden',
      padding: '100px 5% 60px',
    }}>
      {/* Decorative Blobs */}
      <div style={{
        position: 'absolute', top: '15%', left: '-5%',
        width: 320, height: 320,
        background: 'radial-gradient(circle, rgba(162,89,255,0.25) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', right: '-5%',
        width: 280, height: 280,
        background: 'radial-gradient(circle, rgba(123,241,121,0.2) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute', top: '40%', right: '15%',
        width: 200, height: 200,
        background: 'radial-gradient(circle, rgba(255,107,157,0.2) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(30px)',
      }} />

      {/* Floating Shapes */}
      <motion.div {...floatAnim} style={{
        position: 'absolute', top: '15%', right: '8%',
        width: 0, height: 0,
        borderLeft: '18px solid transparent',
        borderRight: '18px solid transparent',
        borderBottom: '30px solid var(--green)',
        opacity: 0.9,
      }} />
      <motion.div
        animate={{ y: [0, 12, 0], transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 } }}
        style={{
          position: 'absolute', top: '25%', left: '6%',
          width: 16, height: 16,
          borderLeft: '8px solid transparent',
          borderRight: '8px solid transparent',
          borderBottom: '14px solid var(--purple)',
          opacity: 0.8,
        }}
      />
      <motion.div
        animate={{ rotate: [0, 360], transition: { duration: 8, repeat: Infinity, ease: 'linear' } }}
        style={{
          position: 'absolute', bottom: '30%', right: '6%',
          width: 20, height: 20,
          background: 'var(--pink)',
          clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
          opacity: 0.7,
        }}
      />

      {/* Pill Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '100px',
          padding: '8px 20px', marginBottom: '32px',
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', fontWeight: 500 }}>
          Changing the Status Quo
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
          fontWeight: 900, color: '#fff',
          lineHeight: 1.1, textAlign: 'center',
          maxWidth: '800px', marginBottom: '12px',
        }}
      >
        The thinkers and
        <br />
        <span style={{ color: 'var(--green)' }}>doers</span> changing
        <br />
        the Status Quo
      </motion.h1>

      {/* Hand icon inline with text */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
        style={{
          position: 'absolute',
          top: 'clamp(180px, 22%, 240px)',
          left: 'clamp(20px, 8%, 80px)',
          fontSize: '2rem',
          filter: 'drop-shadow(0 0 12px rgba(123,241,121,0.5))',
        }}
      >☝️</motion.div>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{
          color: 'rgba(255,255,255,0.55)',
          fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
          maxWidth: '480px', textAlign: 'center',
          lineHeight: 1.7, marginBottom: '44px',
        }}
      >
        We help visionary teams build digital products that inspire, connect, and transform how people experience the world.
      </motion.p>

      {/* CTA Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '64px' }}
      >
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(123,241,121,0.4)' }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: 'var(--green)', color: '#0A0A0A',
            padding: '14px 32px', borderRadius: '100px',
            fontWeight: 700, fontSize: '0.95rem',
            transition: 'all 0.2s',
          }}
        >Start a Project</motion.button>
        <motion.button
          whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.12)' }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff', padding: '14px 32px',
            borderRadius: '100px',
            fontWeight: 600, fontSize: '0.95rem',
            transition: 'all 0.2s',
          }}
        >View Our Work</motion.button>
      </motion.div>

      {/* Avatars Row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {avatars.map((a, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.2, zIndex: 10 }}
              style={{
                width: 44, height: 44, borderRadius: '50%',
                background: a.bg,
                border: '3px solid #0A0A0A',
                marginLeft: i === 0 ? 0 : '-12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: '0.9rem', color: '#0A0A0A',
                cursor: 'pointer', position: 'relative', zIndex: i,
                transition: 'transform 0.2s',
              }}
            >{a.letter}</motion.div>
          ))}
        </div>
        <div>
          <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.95rem' }}>500+ Happy Clients</div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem' }}>Trusted by teams worldwide</div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute', bottom: '32px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
          color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem',
        }}
      >
        <div>Scroll</div>
        <div style={{ fontSize: '1.2rem' }}>↓</div>
      </motion.div>
    </section>
  );
}
