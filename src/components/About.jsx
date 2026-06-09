import { motion } from 'framer-motion'

const stats = [
  { label: 'Class',  value: 'Software Engineer' },
  { label: 'Level',  value: '4 / Final Year' },
  { label: 'Guild',  value: 'PES University, Bangalore' },
  { label: 'Intern', value: 'HyperVerge (Integration Eng.)' },
  { label: 'Status', value: 'Open to SDE roles · 12 LPA+' },
]

export default function About() {
  return (
    <section id="about" style={{
      padding: '120px 0',
      borderTop: '1px solid var(--border)',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '3fr 2fr',
          gap: '80px',
          alignItems: 'start',
        }}
          className="about-grid"
        >
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="label" style={{ display: 'block', marginBottom: '28px' }}>About</span>

            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(22px, 2.8vw, 28px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              lineHeight: 1.3,
              marginBottom: '24px',
            }}>
              Building things that actually work.
            </h2>

            <p style={{
              fontSize: '16px',
              color: 'var(--text-mid)',
              lineHeight: 1.85,
              maxWidth: '560px',
            }}>
              I'm a final-year CSE student at PES University, Bangalore, graduating
              May 2026. Currently interning at HyperVerge as an Integration Engineer
              — building client integrations, configuring SDK workflows, and shipping
              operational dashboards.
              <br /><br />
              I'm actively looking for SDE roles at stable product companies where I
              can grow fast and build things I'm proud of.
            </p>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            {/* Stats card */}
            <div style={{
              background: 'var(--bg-2)',
              border: '1px solid var(--border)',
              borderLeft: '2px solid var(--accent)',
              borderRadius: '4px',
              padding: '28px',
              marginBottom: '20px',
            }}>
              {stats.map((stat, i) => (
                <div key={stat.label} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '16px',
                  padding: '10px 0',
                  borderBottom: i < stats.length - 1 ? '1px solid var(--border)' : 'none',
                }}>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '3px',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    flexShrink: 0,
                  }}>
                    {stat.label}
                  </span>
                  <span style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    textAlign: 'right',
                  }}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Currently live indicator */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 14px',
              background: 'var(--bg-2)',
              border: '1px solid var(--border)',
              borderRadius: '4px',
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#27b75a',
                flexShrink: 0,
                animation: 'pulse-dot 2s ease-in-out infinite',
              }} />
              <span style={{
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '3px',
                color: 'var(--text-mid)',
                textTransform: 'uppercase',
              }}>
                Currently · Open to offers
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}
