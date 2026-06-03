import { motion } from 'framer-motion';

const footerCols = [
  {
    heading: 'Company',
    links: ['About Us', 'Careers', 'Press', 'Blog'],
  },
  {
    heading: 'Services',
    links: ['UI/UX Design', 'Development', 'Strategy', 'Branding'],
  },
  {
    heading: 'Address',
    links: ['hello@thethinkers.co', '+91 98765 43210', 'New Delhi, India', 'Mon–Fri, 9am–6pm'],
  },
  {
    heading: 'Terms & Legal',
    links: ['Privacy Policy', 'Terms of Use', 'Cookie Policy', 'Sitemap'],
  },
];

export default function Footer() {
  return (
    <footer style={{
      background: '#0A0A0A',
      padding: 'clamp(50px, 8vw, 80px) 5% 32px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 'clamp(30px, 5vw, 60px)',
          marginBottom: '60px',
        }}>
          {/* Brand col */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--purple), var(--green))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, color: '#fff',
              }}>✦</div>
              <span style={{
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: '1.1rem', color: '#fff',
              }}>The Thinkers</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '20px' }}>
              Building tomorrow's digital experiences, today.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {['𝕏', 'in', '●', '▶'].map((icon, i) => (
                <motion.a
                  key={i} href="#"
                  whileHover={{ scale: 1.2, color: 'var(--green)' }}
                  style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.07)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem',
                    transition: 'all 0.2s', cursor: 'pointer',
                  }}
                >{icon}</motion.a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {footerCols.map((col, i) => (
            <div key={i}>
              <h4 style={{
                color: '#fff', fontWeight: 700,
                fontSize: '0.85rem', marginBottom: '20px',
                textTransform: 'uppercase', letterSpacing: '0.08em',
              }}>{col.heading}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {col.links.map((link, j) => (
                  <li key={j}>
                    <motion.a
                      href="#"
                      whileHover={{ color: 'var(--green)', x: 3 }}
                      style={{
                        color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem',
                        transition: 'all 0.2s', display: 'inline-block',
                      }}
                    >{link}</motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: '28px',
          display: 'flex', flexWrap: 'wrap', gap: '12px',
          alignItems: 'center', justifyContent: 'space-between',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem' }}>
            © 2024 The Thinkers. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)' }} />
            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem' }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
