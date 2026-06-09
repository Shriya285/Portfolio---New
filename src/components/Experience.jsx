import { motion } from 'framer-motion'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" style={{
      padding: '120px 0',
      borderTop: '1px solid var(--border)',
    }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '64px' }}
        >
          <span className="label">Experience</span>
        </motion.div>

        <div style={{ position: 'relative' }}>
          {/* Timeline left line */}
          <div style={{
            position: 'absolute',
            left: '0',
            top: '12px',
            bottom: '12px',
            width: '1px',
            background: 'linear-gradient(to bottom, var(--accent), var(--accent-dim) 60%, transparent)',
          }} />

          <div style={{ paddingLeft: '40px', display: 'flex', flexDirection: 'column', gap: '0' }}>
            {experience.map((entry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                style={{
                  position: 'relative',
                  paddingBottom: i < experience.length - 1 ? '56px' : '0',
                }}
              >
                {/* Dot on timeline */}
                <div style={{
                  position: 'absolute',
                  left: '-44px',
                  top: '8px',
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  background: i === 0 ? 'var(--accent)' : 'var(--bg-3)',
                  border: `1px solid ${i === 0 ? 'var(--accent)' : 'var(--accent-dim)'}`,
                  zIndex: 1,
                }} />

                {/* Period */}
                <span style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '3px',
                  color: 'var(--gold)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '10px',
                }}>
                  {entry.period}
                </span>

                {/* Role + company */}
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  lineHeight: 1.25,
                  marginBottom: '4px',
                }}>
                  {entry.role}
                </h3>
                {entry.subtitle && (
                  <span style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '4px',
                  }}>
                    {entry.subtitle}
                  </span>
                )}
                <span style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--accent)',
                  display: 'block',
                  marginBottom: '14px',
                }}>
                  {entry.company}
                </span>

                {/* Description */}
                <p style={{
                  fontSize: '15px',
                  color: 'var(--text-mid)',
                  lineHeight: 1.75,
                  maxWidth: '600px',
                }}>
                  {entry.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
