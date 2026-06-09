import { useState } from 'react'
import { motion } from 'framer-motion'
import Ticker from './Ticker'

const links = [
  { label: '✉ Email', href: 'mailto:shriyakonduru@example.com' },
  { label: 'GitHub',  href: '#' },
  { label: 'LinkedIn', href: '#' },
]

function ContactPill({ label, href }) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-block',
        fontSize: '12px',
        fontWeight: 600,
        letterSpacing: '2px',
        color: hovered ? 'var(--accent)' : 'var(--text-mid)',
        border: `1px solid ${hovered ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: '2px',
        padding: '10px 20px',
        transition: 'all 0.18s ease',
        textTransform: 'uppercase',
      }}
    >
      {label}
    </a>
  )
}

export default function Contact() {
  return (
    <section id="contact" style={{
      background: 'var(--bg-2)',
      borderTop: '1px solid var(--border)',
    }}>
      {/* Ticker strip */}
      <div style={{
        borderBottom: '1px solid var(--border)',
        padding: '14px 0',
        overflow: 'hidden',
      }}>
        <Ticker />
      </div>

      {/* Main contact */}
      <div className="container" style={{ padding: '100px 48px 80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center' }}
        >
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(36px, 5vw, 54px)',
            fontWeight: 900,
            color: 'var(--text-primary)',
            letterSpacing: '-2px',
            marginBottom: '16px',
          }}>
            Let's build something.
          </h2>

          <p style={{
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '3px',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            marginBottom: '48px',
          }}>
            Open to SDE roles at product companies &nbsp;·&nbsp; Bangalore
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '14px',
            flexWrap: 'wrap',
          }}>
            {links.map(link => (
              <ContactPill key={link.label} {...link} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid var(--border)',
        padding: '18px 48px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
      }}>
        <span style={{
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '3px',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
        }}>
          Shriya Konduru © 2026
        </span>
        <span style={{
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '3px',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
        }}>
          Built with React · Vite · Framer Motion
        </span>
      </div>
    </section>
  )
}
