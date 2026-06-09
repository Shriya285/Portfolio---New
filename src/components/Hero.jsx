import { motion } from 'framer-motion'
import OrbitalSphere from './OrbitalSphere'
import Ticker from './Ticker'

const nameLines = [
  { text: 'SHRIYA',  ghost: false },
  { text: 'KON',     ghost: false },
  { text: 'DURU.',   ghost: true  },
]

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: 'var(--nav-height)',
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>

          {/* Left — stacked name */}
          <div style={{ flex: '1 1 auto' }}>
            {nameLines.map((line, i) => (
              <motion.div
                key={line.text}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(60px, 8.5vw, 110px)',
                  fontWeight: 900,
                  lineHeight: 0.88,
                  letterSpacing: '-5px',
                  color: line.ghost ? 'transparent' : 'var(--text-primary)',
                  WebkitTextStroke: line.ghost ? '1.5px #1a2828' : undefined,
                  userSelect: 'none',
                }}>
                  {line.text}
                </h1>
              </motion.div>
            ))}

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              style={{
                marginTop: '36px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <div style={{ width: '32px', height: '1px', background: 'var(--accent)' }} />
              <p style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '4px',
                color: 'var(--text-mid)',
                textTransform: 'uppercase',
              }}>
                Integration Engineer &nbsp;·&nbsp; PES University &nbsp;·&nbsp;
                <span style={{ color: 'var(--gold)' }}>2026</span>
              </p>
            </motion.div>

            {/* Scroll hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              style={{
                marginTop: '48px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div style={{
                width: '1px',
                height: '32px',
                background: 'linear-gradient(to bottom, var(--accent), transparent)',
              }} />
              <span style={{
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '4px',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}>
                Scroll to explore
              </span>
            </motion.div>
          </div>

          {/* Right — orbital sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              width: '460px',
              height: '460px',
              flexShrink: 0,
            }}
          >
            <OrbitalSphere />
          </motion.div>
        </div>
      </div>

      {/* Corner marks */}
      <div className="corner-mark tl" style={{ top: 80, left: 0 }} />
      <div className="corner-mark tr" style={{ top: 80, right: 0 }} />
      <div className="corner-mark bl" style={{ bottom: 0, left: 0 }} />

      {/* Bottom ticker strip */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        borderTop: '1px solid var(--border)',
        padding: '12px 0',
        overflow: 'hidden',
      }}>
        <Ticker />
      </div>
    </section>
  )
}
